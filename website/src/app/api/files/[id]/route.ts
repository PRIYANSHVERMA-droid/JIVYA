import { NextRequest, NextResponse } from "next/server";
import { getDatabase, getFileStore } from "@/lib/db/store";
import { COLLECTIONS, PatientDocumentRecord } from "@/lib/db/models";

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

    const fileStore = getFileStore();
    let storedFile = await fileStore.getFile(id);

    // If not found by direct file ID, check if id is a document ID
    if (!storedFile) {
      const db = await getDatabase();
      const doc = await db.collection<PatientDocumentRecord>(COLLECTIONS.DOCUMENTS).findOne({ id });
      const targetFileId = doc?.gridFsFileId || doc?.fileId;
      if (targetFileId) {
        storedFile = await fileStore.getFile(targetFileId);
      }
    }

    if (!storedFile) {
      return new NextResponse("File not found", { status: 404 });
    }

    const contentType = storedFile.contentType || "application/octet-stream";
    const filename = storedFile.filename || "file";
    const isImage = contentType.startsWith("image/");
    const isPdf = contentType === "application/pdf";
    const disposition = isImage || isPdf ? "inline" : "attachment";

    return new Response(new Uint8Array(storedFile.buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": storedFile.sizeBytes.toString(),
        "Content-Disposition": `${disposition}; filename="${encodeURIComponent(filename)}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("[File Stream Error]:", error);
    return new NextResponse(error.message || "Failed to retrieve file", { status: 500 });
  }
}
