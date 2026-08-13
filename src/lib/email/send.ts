import { getTransporter } from "./transporter";
import { adminNotificationTemplate, userAcknowledgementTemplate, type SubmissionEmailData } from "./templates";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@bgvm2027.com";
const SMTP_FROM = process.env.SMTP_FROM || "Bhagavadgita Vishwa Mahotsav 2027 <noreply@bgvm2027.com>";

export async function sendAdminNotification(data: SubmissionEmailData): Promise<void> {
  try {
    await getTransporter().sendMail({
      from: SMTP_FROM,
      to: ADMIN_EMAIL,
      subject: `New ${data.formType} – Bhagavadgita Vishwa Mahotsav 2027 [${data.referenceId}]`,
      html: adminNotificationTemplate(data),
    });
    console.log(`📧 Admin notification sent for ${data.referenceId}`);
  } catch (error) {
    console.error("Admin email failed:", error);
  }
}

export async function sendUserAcknowledgement(data: SubmissionEmailData): Promise<void> {
  try {
    await getTransporter().sendMail({
      from: SMTP_FROM,
      to: data.email,
      subject: `Thank You for Connecting with Bhagavadgita Vishwa Mahotsav 2027 [${data.referenceId}]`,
      html: userAcknowledgementTemplate(data),
    });
    console.log(`📧 Acknowledgement sent to ${data.email}`);
  } catch (error) {
    console.error("User email failed:", error);
  }
}

export async function sendBothEmails(data: SubmissionEmailData): Promise<void> {
  await Promise.allSettled([sendAdminNotification(data), sendUserAcknowledgement(data)]);
}
