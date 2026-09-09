import { NextResponse } from "next/server";
import { getEmailTransporter } from "@/services/emailService";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, inquiryType, subject, message } = body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
    }

    if (!subject || typeof subject !== "string" || !subject.trim()) {
      return NextResponse.json({ error: "Subject is required" }, { status: 400 });
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Message details are required" }, { status: 400 });
    }

    const supportEmail = process.env.SUPPORT_EMAIL || "jivya.health@gmail.com";
    const transporter = getEmailTransporter();

    if (!transporter) {
      console.warn("[JIVYYA CONTACT] SMTP credentials not configured. Contact inquiry logged locally:", {
        name,
        email,
        phone,
        inquiryType,
        subject,
      });
      return NextResponse.json({
        success: true,
        emailSent: false,
        message: "Inquiry received and logged.",
        warning: "SMTP not configured",
      });
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <body style="font-family: sans-serif; background-color: #f8fafc; padding: 24px; color: #1e293b;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; padding: 28px;">
            <h2 style="color: #0f172a; margin-top: 0;">New JIVYYA Portal Inquiry</h2>
            <p style="font-size: 14px; color: #64748b;"><strong>Category:</strong> ${inquiryType}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <table style="width: 100%; font-size: 13px;">
              <tr><td style="color: #64748b; padding: 6px 0;">From:</td><td><strong>${name}</strong></td></tr>
              <tr><td style="color: #64748b; padding: 6px 0;">Email:</td><td><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="color: #64748b; padding: 6px 0;">Phone:</td><td>${phone || "Not provided"}</td></tr>
              <tr><td style="color: #64748b; padding: 6px 0;">Subject:</td><td><strong>${subject}</strong></td></tr>
            </table>
            <h4 style="margin: 20px 0 8px 0; color: #334155;">Message Content:</h4>
            <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0; white-space: pre-wrap; font-size: 14px;">${message}</div>
          </div>
        </body>
      </html>
    `;

    const fromAddress = process.env.SMTP_FROM || `"JIVYYA Portal" <${process.env.SMTP_USER}>`;
    await transporter.sendMail({
      from: fromAddress,
      to: supportEmail,
      replyTo: `${name} <${email}>`,
      subject: `[JIVYYA Inquiry - ${inquiryType.toUpperCase()}] ${subject}`,
      text: `From: ${name} (${email}, ${phone || "no phone"})\nCategory: ${inquiryType}\nSubject: ${subject}\n\n${message}`,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      emailSent: true,
      message: "Inquiry sent directly to support desk.",
    });
  } catch (error: any) {
    console.error("[API_CONTACT_ERROR]", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error processing inquiry" },
      { status: 500 }
    );
  }
}
