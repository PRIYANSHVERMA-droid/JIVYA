import nodemailer from "nodemailer";

export interface SupportTicketPayload {
  ticketNumber: string;
  name: string;
  email: string;
  role: string;
  category: string;
  urgency: string;
  subject: string;
  description: string;
}

const ROLE_LABELS: Record<string, string> = {
  patient: "Patient",
  doctor: "Doctor / Clinician",
  admin: "Hospital Administrator",
  other: "Other User",
};

const CATEGORY_LABELS: Record<string, string> = {
  token_queue: "OPD Token / Queue Sync",
  prescription: "Prescription (Rx) / Lab Report",
  abha: "ABHA ID / ABDM Connection",
  auth: "Sign-In / Password / Session",
  doctor_invite: "Doctor Credential / Invitation",
  bug: "Application Bug / UI Glitch",
};

const URGENCY_CONFIGS: Record<string, { label: string; color: string; bg: string }> = {
  high: { label: "High Urgency (Clinic Delay)", color: "#b91c1c", bg: "#fef2f2" },
  medium: { label: "Medium Urgency (Standard)", color: "#b45309", bg: "#fffbeb" },
  low: { label: "Low Urgency (General Query)", color: "#1d4ed8", bg: "#eff6ff" },
};

export function getEmailTransporter() {
  const host =
    process.env.SMTP_HOST ||
    (process.env.SMTP_USER?.includes("@gmail.com") ? "smtp.gmail.com" : undefined);
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendSupportTicketEmail(ticket: SupportTicketPayload): Promise<{
  sent: boolean;
  messageId?: string;
  error?: string;
}> {
  const supportEmail = process.env.SUPPORT_EMAIL || "jivya.health@gmail.com";
  const transporter = getEmailTransporter();

  const roleName = ROLE_LABELS[ticket.role] || ticket.role;
  const categoryName = CATEGORY_LABELS[ticket.category] || ticket.category;
  const urgency = URGENCY_CONFIGS[ticket.urgency] || URGENCY_CONFIGS.medium;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>[${ticket.ticketNumber}] ${ticket.subject}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
          .container { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
          .header { background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding: 32px; color: #ffffff; }
          .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
          .ticket-tag { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3); }
          .urgency-tag { color: ${urgency.color}; background: ${urgency.bg}; border: 1px solid ${urgency.color}40; }
          .content { padding: 32px; }
          .field-table { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; font-size: 13px; }
          .field-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; }
          .field-label { color: #64748b; font-weight: 600; width: 35%; }
          .field-val { color: #0f172a; font-weight: 600; }
          .description-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-top: 12px; font-size: 14px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; color: #334155; }
          .footer { padding: 20px 32px; background: #f1f5f9; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; }
          .btn { display: inline-block; background: #0284c7; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; font-size: 13px; margin-top: 16px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div style="margin-bottom: 12px;">
              <span class="badge ticket-tag">Ticket #${ticket.ticketNumber}</span>
              <span class="badge urgency-tag" style="margin-left: 6px;">${urgency.label}</span>
            </div>
            <h1 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em;">
              JIVYYA Healthcare Desk Incident
            </h1>
            <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.85;">
              Logged via JIVYYA Portal &bull; ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
            </p>
          </div>

          <div class="content">
            <h2 style="font-size: 16px; font-weight: 700; margin: 0 0 16px 0; color: #0f172a;">
              ${ticket.subject}
            </h2>

            <table class="field-table">
              <tr>
                <td class="field-label">Submitter Name</td>
                <td class="field-val">${ticket.name}</td>
              </tr>
              <tr>
                <td class="field-label">Contact Email</td>
                <td class="field-val"><a href="mailto:${ticket.email}" style="color: #0284c7;">${ticket.email}</a></td>
              </tr>
              <tr>
                <td class="field-label">User Role</td>
                <td class="field-val">${roleName}</td>
              </tr>
              <tr>
                <td class="field-label">Incident Category</td>
                <td class="field-val">${categoryName}</td>
              </tr>
              <tr>
                <td class="field-label">Urgency Level</td>
                <td class="field-val"><span style="color: ${urgency.color}; font-weight: 700;">${urgency.label}</span></td>
              </tr>
            </table>

            <h3 style="font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; margin-bottom: 6px;">
              Detailed Incident Description
            </h3>
            <div class="description-box">${ticket.description}</div>

            <div style="margin-top: 24px; text-align: center;">
              <a href="mailto:${ticket.email}?subject=Re:%20[${ticket.ticketNumber}]%20${encodeURIComponent(ticket.subject)}" class="btn">
                Reply Directly to ${ticket.name}
              </a>
            </div>
          </div>

          <div class="footer">
            <p style="margin: 0;">This email was generated automatically by the JIVYYA Healthcare Support System.</p>
            <p style="margin: 4px 0 0 0;">Recipient Desk: ${supportEmail}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const textContent = `
[JIVYYA SUPPORT INCIDENT: ${ticket.ticketNumber}]
Subject: ${ticket.subject}
Urgency: ${urgency.label}
Category: ${categoryName}
Submitted By: ${ticket.name} (${ticket.email})
Role: ${roleName}
Time: ${new Date().toISOString()}

--- INCIDENT DESCRIPTION ---
${ticket.description}
----------------------------

Reply directly to this email to contact ${ticket.name}.
Target Support Desk: ${supportEmail}
  `.trim();

  if (!transporter) {
    console.warn(
      `[JIVYYA SUPPORT] SMTP credentials not configured (SMTP_USER/SMTP_PASS). Ticket ${ticket.ticketNumber} logged locally:`,
      {
        ticketNumber: ticket.ticketNumber,
        name: ticket.name,
        email: ticket.email,
        subject: ticket.subject,
      }
    );
    return {
      sent: false,
      error: "SMTP credentials not configured. Please define SMTP_USER and SMTP_PASS in environment variables.",
    };
  }

  try {
    const fromAddress = process.env.SMTP_FROM || `"JIVYYA Care Support" <${process.env.SMTP_USER}>`;
    const info = await transporter.sendMail({
      from: fromAddress,
      to: supportEmail,
      replyTo: `${ticket.name} <${ticket.email}>`,
      subject: `[${ticket.urgency.toUpperCase()}] [${ticket.ticketNumber}] ${ticket.subject} - JIVYYA Support`,
      text: textContent,
      html: htmlContent,
    });

    return {
      sent: true,
      messageId: info.messageId,
    };
  } catch (err: any) {
    console.error(`[JIVYYA SUPPORT] Failed to dispatch email for ticket ${ticket.ticketNumber}:`, err);
    return {
      sent: false,
      error: err?.message || "Failed to send email via SMTP transport",
    };
  }
}
