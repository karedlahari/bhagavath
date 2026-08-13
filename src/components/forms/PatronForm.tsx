"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PatronSchema, type PatronFormData } from "@/lib/validation/schemas";
import { PATRON_CATEGORIES } from "@/content/patrons";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField, FormTextarea, FormSelect, FormSuccess, FormError, SubmitButton,
} from "./FormField";

export function PatronForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm<PatronFormData>({
    resolver: zodResolver(PatronSchema),
    defaultValues: { agreeToContact: false },
  });

  const onSubmit = async (data: PatronFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/patron", {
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
        formType="Patron Request"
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
        <FormField label="Phone Number" type="tel" required placeholder="+91 or international" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select your country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="City" required placeholder="Your city" error={errors.city?.message} {...register("city")} />
        <FormField label="Organisation" placeholder="Optional" error={errors.organisation?.message} {...register("organisation")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Designation" placeholder="Your role or title" error={errors.designation?.message} {...register("designation")} />
        <FormSelect
          label="Patron Category"
          required
          placeholder="Select patron category"
          options={PATRON_CATEGORIES.map((c) => ({ value: c.value, label: c.title }))}
          error={errors.patronCategory?.message}
          {...register("patronCategory")}
        />
      </div>
      <FormField label="Preferred Association" placeholder="Country, chapter, or area of interest (optional)" error={errors.preferredAssociation?.message} {...register("preferredAssociation")} />
      <FormTextarea label="Message" placeholder="Tell us about your interest and how you'd like to be associated..." error={errors.message?.message} {...register("message")} />

      {/* Consent */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="agreeToContact"
          className="w-4 h-4 mt-0.5 rounded cursor-pointer flex-shrink-0 accent-yellow-500"
          {...register("agreeToContact")}
        />
        <label htmlFor="agreeToContact" className="text-white/60 text-sm leading-relaxed cursor-pointer">
          I agree to be contacted by the Bhagavadgita Vishwa Mahotsav team regarding my patron enquiry.
          <span className="text-red-400 ml-1" aria-hidden="true">*</span>
        </label>
      </div>
      {errors.agreeToContact && <p className="form-error">{errors.agreeToContact.message}</p>}

      <div className="rounded-xl p-4 text-xs text-white/35 leading-relaxed"
        style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.05)" }}>
        All patron benefits are subject to the final patron framework, permissions and applicable regulations.
      </div>

      <SubmitButton loading={isSubmitting} label="Submit Patron Request" loadingLabel="Submitting your request..." />
    </form>
  );
}
