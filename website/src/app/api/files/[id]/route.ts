import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase, getGridFSBucket } from "@/lib/db/mongodb";
import { COLLECTIONS, MongoPatientDocument } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!id) {
      return new NextResponse("File ID required", { status: 400 });
    }

    const db = await getDatabase();
    const bucket = await getGridFSBucket("medical_files");

    let targetObjectId: ObjectId | null = null;
    let filename = "file";
    let contentType = "application/octet-stream";

    if (ObjectId.isValid(id)) {
      targetObjectId = new ObjectId(id);
    } else {
      // Look up document by custom string ID
      const doc = await db.collection<MongoPatientDocument>(COLLECTIONS.DOCUMENTS).findOne({ id });
      if (doc && doc.gridFsFileId && ObjectId.isValid(doc.gridFsFileId)) {
        targetObjectId = new ObjectId(doc.gridFsFileId);
        filename = doc.name;
        contentType = doc.mimeType;
      }
    }

    if (!targetObjectId) {
      return new NextResponse("File not found", { status: 404 });
    }

    // Find file metadata in GridFS bucket
    const files = await bucket.find({ _id: targetObjectId }).toArray();
    if (!files || files.length === 0) {
      return new NextResponse("File not found in GridFS", { status: 404 });
    }

    const gridFsFile = files[0];
    filename = gridFsFile.filename || filename;
    const fileMetadata = (gridFsFile.metadata || {}) as Record<string, any>;
    contentType = fileMetadata.contentType || (gridFsFile as any).contentType || contentType;

    // Open download stream from MongoDB GridFS
    const downloadStream = bucket.openDownloadStream(targetObjectId);

    // Convert node stream to web ReadableStream
    const webStream = new ReadableStream({
      start(controller) {
        downloadStream.on("data", (chunk: Buffer) => {
          controller.enqueue(new Uint8Array(chunk));
        });
        downloadStream.on("end", () => {
          controller.close();
        });
        downloadStream.on("error", (err) => {
          controller.error(err);
        });
      },
      cancel() {
        downloadStream.destroy();
      },
    });

    const isImage = contentType.startsWith("image/");
    const isPdf = contentType === "application/pdf";
    const disposition = isImage || isPdf ? "inline" : "attachment";

    return new Response(webStream, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": gridFsFile.length.toString(),
        "Content-Disposition": `${disposition}; filename="${encodeURIComponent(filename)}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("[GridFS File Stream Error]:", error);
    return new NextResponse(error.message || "Failed to retrieve file", { status: 500 });
  }
}
