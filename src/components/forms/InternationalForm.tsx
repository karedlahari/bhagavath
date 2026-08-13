"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  InternationalParticipationSchema,
  type InternationalParticipationFormData,
} from "@/lib/validation/schemas";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField, FormTextarea, FormSelect, FormSuccess, FormError, SubmitButton,
} from "./FormField";

const PARTICIPATION_TYPES = [
  { value: "ATTEND_IN_PERSON", label: "Attend In Person — Hyderabad" },
  { value: "DIGITAL_PARTICIPATION", label: "Digital Participation" },
  { value: "COUNTRY_REPRESENTATION", label: "Country Representation" },
  { value: "CULTURAL_REPRESENTATIVE", label: "Cultural Representative" },
  { value: "YOUTH_AMBASSADOR", label: "Youth Ambassador" },
  { value: "SPIRITUAL_REPRESENTATIVE", label: "Spiritual Representative" },
  { value: "SCHOLAR", label: "Scholar / Academic" },
  { value: "MEDIA_REPRESENTATIVE", label: "Media Representative" },
];

export function InternationalForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm<InternationalParticipationFormData>({
    resolver: zodResolver(InternationalParticipationSchema),
  });

  const onSubmit = async (data: InternationalParticipationFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/international", {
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
        formType="International Participation Expression"
        onReset={() => { setSubmitted(false); reset(); setReferenceId(""); }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {serverError && <FormError message={serverError} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Full Name" required placeholder="Your full name" error={errors.fullName?.message} {...register("fullName")} />
        <FormField label="Email Address" type="email" required placeholder="your@email.com" error={errors.email?.message} {...register("email")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone Number" type="tel" required placeholder="+country code number" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select your country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Organisation / Institution" placeholder="Optional" error={errors.organisation?.message} {...register("organisation")} />
        <FormField label="Your Role" placeholder="e.g. Scholar, Community Leader" error={errors.role?.message} {...register("role")} />
      </div>
      <FormSelect
        label="Participation Type"
        required
        placeholder="Select how you wish to participate"
        options={PARTICIPATION_TYPES}
        error={errors.participationType?.message}
        {...register("participationType")}
      />
      <FormTextarea label="Message" placeholder="Tell us about your interest and background..." error={errors.message?.message} {...register("message")} />

      <div className="rounded-xl p-4 text-xs text-white/35 leading-relaxed"
        style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.05)" }}>
        International participation and country representations are subject to formal confirmation, applicable protocols and official announcement.
      </div>

      <SubmitButton loading={isSubmitting} label="Express Interest" loadingLabel="Submitting..." />
    </form>
  );
}
