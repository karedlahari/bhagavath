import { prisma } from "./db";

const PREFIXES = {
  patron: "PAT",
  partner: "PAR",
  volunteer: "VOL",
  international: "INT",
  contact: "CON",
  institutional: "INS",
  digital: "DIG",
  event: "EVT",
} as const;
type FormType = keyof typeof PREFIXES;

export async function generateReferenceId(formType: FormType): Promise<string> {
  const prefix = PREFIXES[formType];
  let count = 0;
  try {
    switch (formType) {
      case "patron": count = await prisma.patronSubmission.count(); break;
      case "partner": count = await prisma.partnerSubmission.count(); break;
      case "volunteer": count = await prisma.volunteerSubmission.count(); break;
      case "international": count = await prisma.internationalParticipation.count(); break;
      case "contact": count = await prisma.contactSubmission.count(); break;
      case "institutional": count = await prisma.institutionalPartnerSubmission.count(); break;
      case "digital": count = await prisma.digitalParticipation.count(); break;
      case "event": count = await prisma.eventRegistration.count(); break;
    }
  } catch {
    count = 0;
  }
  const sequence = String(count + 1).padStart(5, "0");
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  return `BGM-${prefix}-2027-${sequence}-${ts}`;
}
