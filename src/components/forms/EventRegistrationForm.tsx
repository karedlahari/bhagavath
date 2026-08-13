"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EventRegistrationSchema, type EventRegistrationFormData } from "@/lib/validation/schemas";
import { COUNTRIES_LIST } from "@/content/countries-list";
import {
  FormField,
  FormSelect,
  FormTextarea,
  FormSuccess,
  FormError,
  SubmitButton,
} from "./FormField";

const ATTENDANCE_OPTIONS = [
  { value: "INDIVIDUAL", label: "Individual" },
  { value: "GROUP", label: "Group" },
  { value: "ORGANISATION", label: "Organisation" },
];

const EVENT_OPTIONS = [
  { value: "GLOBAL_CURTAIN_RAISER", label: "Global Curtain Raiser" },
  { value: "MAIN_GLOBAL_EVENT", label: "Main Global Event" },
  { value: "BOTH", label: "Both" },
];

export function EventRegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventRegistrationFormData>({
    resolver: zodResolver(EventRegistrationSchema),
  });

  const onSubmit = async (data: EventRegistrationFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/forms/event", {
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
        formType="Event Registration"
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
        <FormField label="Phone" type="tel" required placeholder="+country code number" error={errors.phone?.message} {...register("phone")} />
        <FormSelect label="Country" required placeholder="Select your country" options={COUNTRIES_LIST} error={errors.country?.message} {...register("country")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="State" placeholder="Optional" error={errors.state?.message} {...register("state")} />
        <FormField label="City" placeholder="Optional" error={errors.city?.message} {...register("city")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField label="Organisation" placeholder="Optional" error={errors.organisation?.message} {...register("organisation")} />
        <FormField label="Designation" placeholder="Optional" error={errors.designation?.message} {...register("designation")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormSelect
          label="Attendance Type"
          required
          placeholder="Select attendance type"
          options={ATTENDANCE_OPTIONS}
          error={errors.attendanceType?.message}
          {...register("attendanceType")}
        />
        <FormSelect
          label="Event Preference"
          required
          placeholder="Select event preference"
          options={EVENT_OPTIONS}
          error={errors.eventPreference?.message}
          {...register("eventPreference")}
        />
      </div>

      <FormField
        label="Number of Participants"
        type="number"
        min={1}
        max={5000}
        placeholder="Optional"
        error={errors.groupSize?.message}
        {...register("groupSize", { valueAsNumber: true })}
      />

      <FormField label="Special Requirements" placeholder="Accessibility, dietary, seating, or travel requirements" error={errors.specialRequirements?.message} {...register("specialRequirements")} />
      <FormTextarea label="Message" placeholder="Tell us more about your participation or interest..." error={errors.message?.message} {...register("message")} />

      <SubmitButton loading={isSubmitting} label="Register for the Event" loadingLabel="Submitting..." />
    </form>
  );
}
