const N = "#0d1b4b", G = "#c8962c", GL = "#fbbf24", IV = "#fdf9f0", T = "#1a1a2e", M = "#6b7280";

function base(content: string) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Bhagavadgita Vishwa Mahotsav 2027</title></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Georgia,serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:20px 0;"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.1);">
<tr><td style="background:${N};padding:32px 40px;text-align:center;">
  <p style="margin:0 0 8px;color:${G};font-size:11px;letter-spacing:3px;text-transform:uppercase;font-family:Arial,sans-serif;">ॐ नमो भगवते वासुदेवाय</p>
  <h1 style="margin:0 0 6px;color:#fff;font-size:22px;font-family:Georgia,serif;">Bhagavadgita Vishwa Mahotsav</h1>
  <p style="margin:0 0 4px;color:${G};font-size:14px;font-family:Arial,sans-serif;font-weight:600;">2027</p>
  <p style="margin:0;color:rgba(255,255,255,0.6);font-size:12px;font-family:Arial,sans-serif;font-style:italic;">One Journey - Recitation to Realization</p>
  <p style="margin:6px 0 0;color:rgba(255,255,255,0.4);font-size:11px;font-family:Arial,sans-serif;">18 Countries • 18 Languages • 18 Chapters</p>
</td></tr>
<tr><td style="height:3px;background:linear-gradient(90deg,${N},${G},${N});"></td></tr>
<tr><td style="padding:40px;">${content}</td></tr>
<tr><td style="background:${N};padding:24px 40px;text-align:center;">
  <p style="margin:0 0 4px;color:${G};font-size:12px;font-family:Arial,sans-serif;font-weight:600;">Bhagavadgita Vishwa Mahotsav - 2027</p>
  <p style="margin:0 0 4px;color:rgba(255,255,255,0.5);font-size:11px;font-family:Arial,sans-serif;">20 December 2026 - Global Curtain Raiser</p>
  <p style="margin:0 0 4px;color:rgba(255,255,255,0.5);font-size:11px;font-family:Arial,sans-serif;">06 February 2027 - Main Global Event</p>
  <p style="margin:0;color:rgba(255,255,255,0.3);font-size:11px;font-family:Arial,sans-serif;">Hyderabad • Telangana • India</p>
</td></tr>
</table></td></tr></table></body></html>`;
}

export interface SubmissionEmailData {
  referenceId: string; formType: string; submittedAt: string;
  name: string; email: string; phone?: string; country?: string; city?: string;
  organisation?: string; designation?: string; category?: string; message?: string;
  additionalFields?: Record<string, string>;
}

export function adminNotificationTemplate(data: SubmissionEmailData): string {
  const extra = data.additionalFields
    ? Object.entries(data.additionalFields).map(([k, v]) =>
        `<tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:8px 12px;color:${M};font-size:13px;font-family:Arial,sans-serif;font-weight:600;width:40%;vertical-align:top;">${k}</td><td style="padding:8px 12px;color:${T};font-size:13px;font-family:Arial,sans-serif;">${v || "—"}</td></tr>`
      ).join("") : "";

  function row(label: string, val?: string, odd = false) {
    if (!val) return "";
    return `<tr style="border-bottom:1px solid #f3f4f6;${odd ? "background:#fafafa;" : ""}"><td style="padding:8px 12px;color:${M};font-size:13px;font-family:Arial,sans-serif;font-weight:600;width:40%;">${label}</td><td style="padding:8px 12px;color:${T};font-size:13px;font-family:Arial,sans-serif;">${val}</td></tr>`;
  }

  const content = `
<div style="background:${G};border-radius:4px;padding:2px 12px;display:inline-block;margin-bottom:20px;"><p style="margin:0;color:${N};font-size:11px;font-family:Arial,sans-serif;font-weight:700;letter-spacing:2px;text-transform:uppercase;">NEW SUBMISSION</p></div>
<h2 style="margin:0 0 8px;color:${N};font-size:20px;font-family:Georgia,serif;">${data.formType}</h2>
<p style="margin:0 0 20px;color:${M};font-size:13px;font-family:Arial,sans-serif;">Received: ${data.submittedAt}</p>
<div style="background:${IV};border-left:4px solid ${G};border-radius:4px;padding:16px;margin-bottom:20px;">
  <p style="margin:0 0 4px;color:${N};font-size:14px;font-family:Georgia,serif;font-weight:600;">Reference ID</p>
  <p style="margin:0;color:${G};font-size:20px;font-family:'Courier New',monospace;font-weight:700;">${data.referenceId}</p>
</div>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:6px;overflow:hidden;margin-bottom:20px;">
  <tr style="background:#f9fafb;"><td colspan="2" style="padding:10px 12px;color:${N};font-size:12px;font-family:Arial,sans-serif;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-bottom:1px solid #e5e7eb;">Submission Details</td></tr>
  ${row("Full Name", data.name)}${row("Email", data.email, true)}${row("Phone", data.phone)}${row("Country", data.country, true)}
  ${row("City", data.city)}${row("Organisation", data.organisation, true)}${row("Designation", data.designation)}${row("Category", data.category, true)}
  ${extra}
  ${data.message ? `<tr><td style="padding:8px 12px;color:${M};font-size:13px;font-family:Arial,sans-serif;font-weight:600;vertical-align:top;">Message</td><td style="padding:8px 12px;color:${T};font-size:13px;font-family:Arial,sans-serif;">${data.message.replace(/\n/g, "<br>")}</td></tr>` : ""}
</table>
<p style="margin:0;color:${M};font-size:12px;font-family:Arial,sans-serif;text-align:center;">Log in to the admin dashboard to review and update the submission status.</p>`;

  return base(content);
}

export function userAcknowledgementTemplate(data: SubmissionEmailData): string {
  const content = `
<p style="margin:0 0 16px;color:${N};font-size:18px;font-family:Georgia,serif;">Dear ${data.name},</p>
<p style="margin:0 0 20px;color:${T};font-size:14px;font-family:Arial,sans-serif;line-height:1.7;">Namaste. Thank you for connecting with Bhagavadgita Vishwa Mahotsav - 2027.</p>
<p style="margin:0 0 20px;color:${T};font-size:14px;font-family:Arial,sans-serif;line-height:1.7;">We have received your <strong>${data.formType}</strong>. Our team will review and connect with you.</p>
<div style="background:${IV};border:1px solid rgba(200,150,44,0.3);border-left:4px solid ${G};border-radius:6px;padding:20px;margin-bottom:24px;text-align:center;">
  <p style="margin:0 0 6px;color:${M};font-size:12px;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Your Reference ID</p>
  <p style="margin:0;color:${G};font-size:22px;font-family:'Courier New',monospace;font-weight:700;">${data.referenceId}</p>
  <p style="margin:6px 0 0;color:${M};font-size:11px;font-family:Arial,sans-serif;">Please keep this for your records</p>
</div>
<div style="background:${N};border-radius:6px;padding:20px;margin-bottom:24px;text-align:center;">
  <p style="margin:0 0 8px;color:${GL};font-size:13px;font-family:Georgia,serif;font-style:italic;">"The Bhagavad Gita belongs to humanity."</p>
  <p style="margin:0;color:rgba(255,255,255,0.5);font-size:11px;font-family:Arial,sans-serif;">18 Countries • 18 Languages • 18 Chapters</p>
</div>
<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:6px;overflow:hidden;margin-bottom:24px;">
  <tr style="background:#f9fafb;"><td colspan="2" style="padding:10px 12px;color:${N};font-size:12px;font-family:Arial,sans-serif;font-weight:700;letter-spacing:1px;border-bottom:1px solid #e5e7eb;">EVENT DATES</td></tr>
  <tr style="border-bottom:1px solid #f3f4f6;"><td style="padding:10px 12px;color:${M};font-size:13px;font-family:Arial,sans-serif;font-weight:600;">Global Curtain Raiser</td><td style="padding:10px 12px;color:${N};font-size:13px;font-family:Georgia,serif;font-weight:600;">20 December 2026</td></tr>
  <tr><td style="padding:10px 12px;color:${M};font-size:13px;font-family:Arial,sans-serif;font-weight:600;">Main Global Event</td><td style="padding:10px 12px;color:${N};font-size:13px;font-family:Georgia,serif;font-weight:600;">06 February 2027 — Hyderabad, India</td></tr>
</table>
<p style="margin:0 0 4px;color:${T};font-size:14px;font-family:Arial,sans-serif;">With gratitude and warm regards,</p>
<p style="margin:0;color:${N};font-size:14px;font-family:Georgia,serif;font-weight:600;">The Bhagavadgita Vishwa Mahotsav Team</p>
<p style="margin:4px 0 0;color:${M};font-size:12px;font-family:Arial,sans-serif;">Hyderabad • Telangana • India</p>`;

  return base(content);
}
