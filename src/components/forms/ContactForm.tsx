"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, type ContactFormData } from "@/lib/validation/schemas";
import {
  FormField, FormTextarea, FormSelect, FormSuccess, FormError, SubmitButton,
} from "./FormField";

const ENQUIRY_TYPES = [
  { value: "GENERAL_ENQUIRY", label: "General Enquiry" },
  { value: "PATRON_ASSOCIATION", label: "Patron Association" },
  { value: "CORPORATE_PARTNERSHIP", label: "Corporate Partnership" },
  { value: "INTERNATIONAL_PARTICIPATION", label: "International Participation" },
  { value: "COUNTRY_COORDINATION", label: "Country Coordination" },
  { value: "SPIRITUAL_INSTITUTIONAL", label: "Spiritual / Institutional Association" },
  { value: "MEDIA_PARTNERSHIP", label: "Media Partnership" },
  { value: "VOLUNTEER", label: "Volunteer" },
  { value: "CULTURAL_PARTNERSHIP", label: "Cultural Partnership" },
  { value: "INTERNATIONAL_DELEGATION", label: "International Delegation" },
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(ContactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) { setServerError(json.error || "Submission failed."); return; }
      setReferenceId(json.referenceId);
      setSubmitted(true);
    } catch {
      setServerError("Network error. Please try again.");
    }
  };

  if (submitted) {
    return (
      <FormSuccess
        referenceId={referenceId}
        formType="Enquiry"
        onReset={() => { setSubmitted(false); reset(); setReferenceId(""); }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {serverError && <FormError message={serverError} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Your Name" required placeholder="Full name" error={errors.name?.message} {...register("name")} />
        <FormField label="Email Address" type="email" required placeholder="your@email.com" error={errors.email?.message} {...register("email")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone Number" type="tel" placeholder="+91 or international (optional)" error={errors.phone?.message} {...register("phone")} />
        <FormField label="Organisation" placeholder="Optional" error={errors.organisation?.message} {...register("organisation")} />
      </div>
      <FormSelect label="Enquiry Type" required placeholder="Select enquiry type" options={ENQUIRY_TYPES} error={errors.enquiryType?.message} {...register("enquiryType")} />
      <FormField label="Subject" required placeholder="Brief subject of your enquiry" error={errors.subject?.message} {...register("subject")} />
      <FormTextarea label="Message" required placeholder="Please describe your enquiry in detail..." rows={5} error={errors.message?.message} {...register("message")} />

      <SubmitButton loading={isSubmitting} label="Send Enquiry" loadingLabel="Sending..." />
    </form>
  );
}
