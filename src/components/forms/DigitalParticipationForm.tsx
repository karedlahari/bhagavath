"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DigitalParticipationSchema, type DigitalParticipationFormData } from "@/lib/validation/schemas";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField,
  FormSelect,
  FormTextarea,
  FormSuccess,
  FormError,
  SubmitButton,
} from "./FormField";

export function DigitalParticipationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DigitalParticipationFormData>({
    resolver: zodResolver(DigitalParticipationSchema),
  });

  const onSubmit = async (data: DigitalParticipationFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/digital", {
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
        formType="Digital Participation"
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
        <FormField label="Full Name" required placeholder="Your full name" error={errors.fullName?.message} {...register("fullName")} />
        <FormField label="Email" type="email" required placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Phone" type="tel" placeholder="Optional" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select your country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Organisation" placeholder="Optional" error={errors.organisation?.message} {...register("organisation")} />
        <FormField label="Participation From" placeholder="City / Region / Country" error={errors.participationFrom?.message} {...register("participationFrom")} />
      </div>

      <FormField label="Group Size" placeholder="Optional" error={errors.groupSize?.message} {...register("groupSize")} />
      <FormTextarea label="Message" placeholder="Share your participation goals, interests, or group details..." error={errors.message?.message} {...register("message")} />

      <SubmitButton loading={isSubmitting} label="Submit Digital Participation" loadingLabel="Submitting..." />
    </form>
  );
}
