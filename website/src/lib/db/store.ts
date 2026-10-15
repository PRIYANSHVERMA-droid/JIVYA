/**
 * In-memory Healthcare Database & File Store for JIVYYA
 * Fast, zero-dependency server database store.
 */

export interface StoredFile {
  id: string;
  filename: string;
  buffer: Buffer;
  contentType: string;
  sizeBytes: number;
  metadata: Record<string, any>;
  uploadedAt: Date;
}

export interface Cursor<T> {
  sort(sortSpec: Record<string, 1 | -1>): Cursor<T>;
  limit(n: number): Cursor<T>;
  toArray(): Promise<T[]>;
}

function matchFilter(item: any, filter: Record<string, any>): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;

  for (const [key, val] of Object.entries(filter)) {
    if (key === "$or" && Array.isArray(val)) {
      const orMatched = val.some((subFilter) => matchFilter(item, subFilter));
      if (!orMatched) return false;
      continue;
    }

    if (val && typeof val === "object" && "$in" in val && Array.isArray(val.$in)) {
      if (!val.$in.includes(item[key])) return false;
      continue;
    }

    if (item[key] !== val) {
      return false;
    }
  }

  return true;
}

export class MemoryCollection<T extends Record<string, any> = Record<string, any>> {
  private items: T[] = [];

  constructor(public readonly name: string, initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  find(filter: Record<string, any> = {}): Cursor<T> {
    const matched = this.items.filter((item) => matchFilter(item, filter));

    let sortSpec: Record<string, 1 | -1> | null = null;
    let limitCount: number | null = null;

    const cursor: Cursor<T> = {
      sort(spec: Record<string, 1 | -1>) {
        sortSpec = spec;
        return cursor;
      },
      limit(n: number) {
        limitCount = n;
        return cursor;
      },
      async toArray(): Promise<T[]> {
        let result = [...matched];
        if (sortSpec) {
          const entries = Object.entries(sortSpec);
          result.sort((a, b) => {
            for (const [key, dir] of entries) {
              const aVal = a[key];
              const bVal = b[key];
              if (aVal === bVal) continue;
              if (aVal === undefined || aVal === null) return 1;
              if (bVal === undefined || bVal === null) return -1;
              const cmp = aVal < bVal ? -1 : 1;
              return dir === 1 ? cmp : -cmp;
            }
            return 0;
          });
        }
        if (typeof limitCount === "number" && limitCount > 0) {
          result = result.slice(0, limitCount);
        }
        // Deep clone items so modifications don't corrupt in-place
        return result.map((item) => ({ ...item }));
      },
    };

    return cursor;
  }

  async findOne(filter: Record<string, any>): Promise<T | null> {
    const item = this.items.find((x) => matchFilter(x, filter));
    return item ? { ...item } : null;
  }

  async insertOne(doc: T): Promise<{ insertedId: string }> {
    const cloned: any = { ...doc };
    if (!cloned.id && !cloned._id) {
      cloned.id = `id_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    }
    this.items.push(cloned);
    return { insertedId: cloned.id || cloned._id };
  }

  async insertMany(docs: T[]): Promise<{ insertedCount: number }> {
    for (const doc of docs) {
      await this.insertOne(doc);
    }
    return { insertedCount: docs.length };
  }

  async updateOne(
    filter: Record<string, any>,
    update: Record<string, any>,
    options?: { upsert?: boolean }
  ): Promise<{ matchedCount: number; modifiedCount: number; upsertedId?: string }> {
    const index = this.items.findIndex((item) => matchFilter(item, filter));

    if (index >= 0) {
      const existing = this.items[index];
      const updated = { ...existing };

      if (update.$set) {
        Object.assign(updated, update.$set);
      }
      if (update.$push) {
        const target = updated as Record<string, any>;
        for (const [field, pushVal] of Object.entries(update.$push)) {
          const arr = Array.isArray(target[field]) ? [...target[field]] : [];
          if (pushVal && typeof pushVal === "object" && "$each" in pushVal && Array.isArray((pushVal as any).$each)) {
            arr.push(...(pushVal as any).$each);
          } else {
            arr.push(pushVal);
          }
          target[field] = arr;
        }
      }
      if (!update.$set && !update.$push) {
        Object.assign(updated, update);
      }

      this.items[index] = updated;
      return { matchedCount: 1, modifiedCount: 1 };
    }

    if (options?.upsert) {
      const newDoc: any = {};
      if (filter && !filter.$or) {
        for (const [k, v] of Object.entries(filter)) {
          if (typeof v !== "object") newDoc[k] = v;
        }
      }
      if (update.$setOnInsert) {
        Object.assign(newDoc, update.$setOnInsert);
      }
      if (update.$set) {
        Object.assign(newDoc, update.$set);
      }
      if (!update.$set && !update.$setOnInsert) {
        Object.assign(newDoc, update);
      }

      await this.insertOne(newDoc);
      return { matchedCount: 0, modifiedCount: 1, upsertedId: newDoc.id };
    }

    return { matchedCount: 0, modifiedCount: 0 };
  }

  async deleteOne(filter: Record<string, any>): Promise<{ deletedCount: number }> {
    const index = this.items.findIndex((item) => matchFilter(item, filter));
    if (index >= 0) {
      this.items.splice(index, 1);
      return { deletedCount: 1 };
    }
    return { deletedCount: 0 };
  }

  async deleteMany(filter: Record<string, any>): Promise<{ deletedCount: number }> {
    const initialLen = this.items.length;
    this.items = this.items.filter((item) => !matchFilter(item, filter));
    return { deletedCount: initialLen - this.items.length };
  }

  async countDocuments(filter: Record<string, any> = {}): Promise<number> {
    return this.items.filter((item) => matchFilter(item, filter)).length;
  }
}

export class MemoryFileStore {
  private files: Map<string, StoredFile> = new Map();

  async saveFile(
    id: string,
    filename: string,
    buffer: Buffer,
    contentType: string,
    metadata: Record<string, any> = {}
  ): Promise<StoredFile> {
    const file: StoredFile = {
      id,
      filename,
      buffer,
      contentType: contentType || "application/octet-stream",
      sizeBytes: buffer.length,
      metadata,
      uploadedAt: new Date(),
    };
    this.files.set(id, file);
    return file;
  }

  async getFile(id: string): Promise<StoredFile | null> {
    return this.files.get(id) || null;
  }

  async deleteFile(id: string): Promise<boolean> {
    return this.files.delete(id);
  }

  async hasFile(id: string): Promise<boolean> {
    return this.files.has(id);
  }
}

export class DatabaseStore {
  private collections: Map<string, MemoryCollection> = new Map();
  public readonly files = new MemoryFileStore();

  collection<T extends Record<string, any> = Record<string, any>>(name: string): MemoryCollection<T> {
    let col = this.collections.get(name);
    if (!col) {
      col = new MemoryCollection(name);
      this.collections.set(name, col);
    }
    return col as MemoryCollection<T>;
  }
}

// Global server singleton across API routes
declare global {
  // eslint-disable-next-line no-var
  var _databaseStore: DatabaseStore | undefined;
}

export function getDatabaseStore(): DatabaseStore {
  if (!globalThis._databaseStore) {
    globalThis._databaseStore = new DatabaseStore();
  }
  return globalThis._databaseStore;
}

export async function getDatabase(): Promise<DatabaseStore> {
  return getDatabaseStore();
}

export function getFileStore(): MemoryFileStore {
  return getDatabaseStore().files;
}

export async function isDbReady(): Promise<boolean> {
  return true;
}
