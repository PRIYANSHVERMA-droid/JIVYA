import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/store";
import { COLLECTIONS, DiagnosticReportRecord } from "@/lib/db/models";
import { seedInitialDataIfEmpty } from "@/lib/db/seed";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await seedInitialDataIfEmpty();
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");
    const category = searchParams.get("category");

    const query: Record<string, any> = {};
    if (patientId) query.patientId = patientId;
    if (category) query.category = category;

    const db = await getDatabase();
    const reports = await db
      .collection<DiagnosticReportRecord>(COLLECTIONS.DIAGNOSTIC_REPORTS)
      .find(query)
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json({ success: true, reports });
  } catch (error: any) {
    console.error("[Diagnostic Reports GET Error]:", error);
    return NextResponse.json({ success: false, error: error.message, reports: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const db = await getDatabase();

    const newReport: DiagnosticReportRecord = {
      ...body,
      id: body.id || `rep-${Date.now()}`,
      date: body.date || new Date().toISOString().split("T")[0],
      status: body.status || "reviewed",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection<DiagnosticReportRecord>(COLLECTIONS.DIAGNOSTIC_REPORTS).insertOne(newReport);

    return NextResponse.json({ success: true, report: newReport }, { status: 201 });
  } catch (error: any) {
    console.error("[Diagnostic Reports POST Error]:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
