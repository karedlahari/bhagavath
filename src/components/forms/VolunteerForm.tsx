"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VolunteerSchema, type VolunteerFormData } from "@/lib/validation/schemas";
import { VOLUNTEER_AREAS } from "@/content/vision";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField, FormTextarea, FormSelect, FormSuccess, FormError, SubmitButton,
} from "./FormField";

export function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register, handleSubmit, reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormData>({ resolver: zodResolver(VolunteerSchema) });

  const onSubmit = async (data: VolunteerFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/volunteer", {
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
        formType="Volunteer Registration"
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
        <FormField label="Age" type="number" placeholder="Your age (min 16)" error={errors.age?.message} {...register("age", { valueAsNumber: true })} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormSelect label="Country" required placeholder="Select country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
        <FormField label="City" required placeholder="Your city" error={errors.city?.message} {...register("city")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Occupation" placeholder="Your current occupation" error={errors.occupation?.message} {...register("occupation")} />
        <FormSelect
          label="Preferred Volunteer Area"
          placeholder="Select preferred area"
          options={VOLUNTEER_AREAS.map((a) => ({ value: a, label: a }))}
          error={errors.preferredArea?.message}
          {...register("preferredArea")}
        />
      </div>
      <FormField label="Skills" placeholder="Languages, tech skills, cultural knowledge, etc." error={errors.skills?.message} {...register("skills")} />
      <FormField label="Availability" placeholder="Available dates / periods (e.g. December 2026, February 2027)" error={errors.availability?.message} {...register("availability")} />
      <FormTextarea label="Message" placeholder="Tell us why you'd like to volunteer and what you can contribute..." error={errors.message?.message} {...register("message")} />

      <SubmitButton loading={isSubmitting} label="Register as Volunteer" loadingLabel="Registering..." />
    </form>
  );
}
