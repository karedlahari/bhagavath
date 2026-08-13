"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PartnerSchema, type PartnerFormData } from "@/lib/validation/schemas";
import { PARTNER_CATEGORIES } from "@/content/partners";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField, FormTextarea, FormSelect, FormSuccess, FormError, SubmitButton,
} from "./FormField";

export function PartnerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerFormData>({ resolver: zodResolver(PartnerSchema) });

  const onSubmit = async (data: PartnerFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) { setServerError(json.error || "Submission failed. Please try again."); return; }
      setReferenceId(json.referenceId);
      setSubmitted(true);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
  };

  if (submitted) {
    return (
      <FormSuccess
        referenceId={referenceId}
        formType="Partnership Enquiry"
        onReset={() => { setSubmitted(false); reset(); setReferenceId(""); }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {serverError && <FormError message={serverError} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Your Name" required placeholder="Full name" error={errors.name?.message} {...register("name")} />
        <FormField label="Organisation" required placeholder="Company / Organisation name" error={errors.organisation?.message} {...register("organisation")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Designation" placeholder="Your role or title" error={errors.designation?.message} {...register("designation")} />
        <FormField label="Email Address" type="email" required placeholder="your@email.com" error={errors.email?.message} {...register("email")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone Number" type="tel" required placeholder="+91 or international" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="City" required placeholder="Your city" error={errors.city?.message} {...register("city")} />
        <FormSelect
          label="Partnership Type"
          required
          placeholder="Select partnership type"
          options={PARTNER_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
          error={errors.partnerType?.message}
          {...register("partnerType")}
        />
      </div>
      <FormField label="Website" type="url" placeholder="https://yourorganisation.com (optional)" error={errors.website?.message} {...register("website")} />
      <FormTextarea label="Message" placeholder="Tell us about your organisation and how you'd like to partner..." error={errors.message?.message} {...register("message")} />

      <div className="rounded-xl p-4 text-xs text-white/35 leading-relaxed"
        style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.05)" }}>
        Custom partnership opportunities may be developed depending on organisational objectives. All partnerships are subject to formal agreement.
      </div>

      <SubmitButton loading={isSubmitting} label="Submit Partnership Enquiry" loadingLabel="Submitting..." />
    </form>
  );
}
