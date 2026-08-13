import { z } from "zod";

const nameField = z.string().min(2, "Name must be at least 2 characters").max(100);
const emailField = z.string().email("Please enter a valid email address").max(254);
const phoneRequired = z.string().min(7, "Please enter a valid phone number").max(20);
const phoneOptional = z.string().min(7).max(20).optional().or(z.literal(""));
const countryField = z.string().min(2, "Country is required").max(100);
const cityField = z.string().min(2, "City is required").max(100);
const messageField = z.string().max(2000).optional().or(z.literal(""));
const orgField = z.string().max(200).optional().or(z.literal(""));
const desigField = z.string().max(200).optional().or(z.literal(""));

export const PatronSchema = z.object({
  fullName: nameField, email: emailField, phone: phoneRequired,
  country: countryField, city: cityField, organisation: orgField, designation: desigField,
  patronCategory: z.enum(["GLOBAL_CHIEF_PATRON","COUNTRY_CHIEF_PATRON","GLOBAL_CHAPTER_PATRON","COUNTRY_PATRON","INTERNATIONAL_PATRON","SUPPORTING_PATRON"], { required_error: "Please select a patron category" }),
  preferredAssociation: z.string().max(500).optional().or(z.literal("")),
  message: messageField,
  agreeToContact: z.boolean().refine((v) => v === true, { message: "You must agree to be contacted" }),
});
export type PatronFormData = z.infer<typeof PatronSchema>;

export const PartnerSchema = z.object({
  name: nameField, organisation: z.string().min(2, "Organisation is required").max(200),
  designation: desigField, email: emailField, phone: phoneRequired,
  country: countryField, city: cityField,
  partnerType: z.enum(["TITLE_PARTNER","PRESENTING_PARTNER","POWERED_BY_PARTNER","ASSOCIATE_PARTNER","COUNTRY_PARTNER","CHAPTER_PARTNER","DIGITAL_PARTNER","TECHNOLOGY_PARTNER","HOSPITALITY_PARTNER","TRAVEL_PARTNER","KNOWLEDGE_PARTNER","CULTURAL_PARTNER","MEDIA_PARTNER","BROADCAST_PARTNER","SUPPORTING_PARTNER","IN_KIND_PARTNER"], { required_error: "Please select a partnership type" }),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  message: messageField,
});
export type PartnerFormData = z.infer<typeof PartnerSchema>;

export const VolunteerSchema = z.object({
  fullName: nameField, email: emailField, phone: phoneRequired,
  age: z.number().int().min(16, "Must be at least 16").max(100).optional(),
  country: countryField, city: cityField,
  occupation: orgField, skills: z.string().max(500).optional().or(z.literal("")),
  preferredArea: z.string().max(200).optional().or(z.literal("")),
  availability: z.string().max(200).optional().or(z.literal("")),
  message: messageField,
});
export type VolunteerFormData = z.infer<typeof VolunteerSchema>;

export const InternationalParticipationSchema = z.object({
  fullName: nameField, email: emailField, phone: phoneRequired, country: countryField,
  organisation: orgField, role: z.string().max(200).optional().or(z.literal("")),
  participationType: z.enum(["ATTEND_IN_PERSON","DIGITAL_PARTICIPATION","COUNTRY_REPRESENTATION","CULTURAL_REPRESENTATIVE","YOUTH_AMBASSADOR","SPIRITUAL_REPRESENTATIVE","SCHOLAR","MEDIA_REPRESENTATIVE"], { required_error: "Please select a participation type" }),
  message: messageField,
});
export type InternationalParticipationFormData = z.infer<typeof InternationalParticipationSchema>;

export const ContactSchema = z.object({
  name: nameField, email: emailField, phone: phoneOptional, organisation: orgField,
  subject: z.string().min(3, "Subject is required").max(200),
  enquiryType: z.enum(["GENERAL_ENQUIRY","PATRON_ASSOCIATION","CORPORATE_PARTNERSHIP","INTERNATIONAL_PARTICIPATION","COUNTRY_COORDINATION","SPIRITUAL_INSTITUTIONAL","MEDIA_PARTNERSHIP","VOLUNTEER","CULTURAL_PARTNERSHIP","INTERNATIONAL_DELEGATION"], { required_error: "Please select an enquiry type" }),
  message: z.string().min(10, "Please provide a message").max(2000),
});
export type ContactFormData = z.infer<typeof ContactSchema>;

export const EventRegistrationSchema = z.object({
  fullName: nameField,
  email: emailField,
  phone: phoneRequired,
  country: countryField,
  state: z.string().max(100).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  organisation: orgField,
  designation: desigField,
  attendanceType: z.enum(["INDIVIDUAL", "GROUP", "ORGANISATION"], { required_error: "Please select an attendance type" }),
  eventPreference: z.enum(["GLOBAL_CURTAIN_RAISER", "MAIN_GLOBAL_EVENT", "BOTH"], { required_error: "Please select an event preference" }),
  groupSize: z.coerce.number().int("Please enter a valid number of participants").min(1, "Participants must be at least 1").max(5000, "Participants cannot exceed 5000").optional(),
  specialRequirements: z.string().max(500).optional().or(z.literal("")),
  message: messageField,
});
export type EventRegistrationFormData = z.infer<typeof EventRegistrationSchema>;

export const DigitalParticipationSchema = z.object({
  fullName: nameField,
  email: emailField,
  phone: phoneOptional,
  country: countryField,
  organisation: orgField,
  participationFrom: z.string().max(200).optional().or(z.literal("")),
  groupSize: z.string().max(100).optional().or(z.literal("")),
  message: messageField,
});
export type DigitalParticipationFormData = z.infer<typeof DigitalParticipationSchema>;

export const InstitutionalPartnerSchema = z.object({
  name: nameField,
  institution: z.string().min(2, "Institution is required").max(200),
  designation: desigField,
  email: emailField,
  phone: phoneRequired,
  country: countryField,
  city: cityField,
  institutionType: z.string().max(200).optional().or(z.literal("")),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  message: messageField,
});
export type InstitutionalPartnerFormData = z.infer<typeof InstitutionalPartnerSchema>;

export const AdminLoginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Password is required"),
});
export type AdminLoginFormData = z.infer<typeof AdminLoginSchema>;
