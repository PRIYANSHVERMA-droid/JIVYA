import { NextResponse } from "next/server";
import { sendSupportTicketEmail, SupportTicketPayload } from "@/services/emailService";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, role, category, urgency, subject, description } = body;

    // Validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
    }

    if (!subject || typeof subject !== "string" || !subject.trim()) {
      return NextResponse.json({ error: "Subject is required" }, { status: 400 });
    }

    if (!description || typeof description !== "string" || !description.trim()) {
      return NextResponse.json({ error: "Description is required" }, { status: 400 });
    }

    // Generate ticket number
    const ticketNumber = "JIV-" + Math.floor(100000 + Math.random() * 900000);

    const ticket: SupportTicketPayload = {
      ticketNumber,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: role || "patient",
      category: category || "token_queue",
      urgency: urgency || "medium",
      subject: subject.trim(),
      description: description.trim(),
    };

    // Dispatch email
    const result = await sendSupportTicketEmail(ticket);

    return NextResponse.json({
      success: true,
      ticketNumber,
      emailSent: result.sent,
      message: result.sent
        ? "Support ticket logged and dispatched to JIVYYA Care Desk."
        : "Support ticket logged successfully.",
      warning: result.error,
    });
  } catch (error: any) {
    console.error("[API_SUPPORT_TICKET_ERROR]", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error processing support ticket" },
      { status: 500 }
    );
  }
}
