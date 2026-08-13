"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InstitutionalPartnerSchema, type InstitutionalPartnerFormData } from "@/lib/validation/schemas";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField,
  FormSelect,
  FormTextarea,
  FormSuccess,
  FormError,
  SubmitButton,
} from "./FormField";

export function InstitutionalPartnerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InstitutionalPartnerFormData>({
    resolver: zodResolver(InstitutionalPartnerSchema),
  });

  const onSubmit = async (data: InstitutionalPartnerFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/institutional", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Submission failed.");
        return;
      }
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
        formType="Institutional Partnership"
        onReset={() => {
          setSubmitted(false);
          reset();
          setReferenceId("");
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {serverError && <FormError message={serverError} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Name" required placeholder="Your full name" error={errors.name?.message} {...register("name")} />
        <FormField label="Institution" required placeholder="Institution / organisation name" error={errors.institution?.message} {...register("institution")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Designation" placeholder="Optional" error={errors.designation?.message} {...register("designation")} />
        <FormField label="Email" type="email" required placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone" type="tel" required placeholder="+country code number" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select your country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="City" required placeholder="Your city" error={errors.city?.message} {...register("city")} />
        <FormField label="Institution Type" placeholder="Optional" error={errors.institutionType?.message} {...register("institutionType")} />
      </div>

      <FormField label="Website" type="url" placeholder="https://example.org" error={errors.website?.message} {...register("website")} />
      <FormTextarea label="Message" placeholder="Tell us about your institution and collaborative interests..." error={errors.message?.message} {...register("message")} />

      <SubmitButton loading={isSubmitting} label="Submit Institutional Partner Registration" loadingLabel="Submitting..." />
    </form>
  );
}
