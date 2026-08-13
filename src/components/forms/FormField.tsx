"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

// ── Input ────────────────────────────────────────────────────────────────────
interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, required, className, id, ...props }, ref) => {
    const fieldId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label htmlFor={fieldId} className="form-label">
          {label}
          {required && (
            <span className="text-saffron-400 ml-1" aria-hidden="true">*</span>
          )}
        </label>
        <input
          ref={ref}
          id={fieldId}
          className={cn(
            "form-input",
            error && "border-red-500/50 focus:border-red-500/70",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${fieldId}-error`} className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormField.displayName = "FormField";

// ── Textarea ─────────────────────────────────────────────────────────────────
interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const FormTextarea = forwardRef<
  HTMLTextAreaElement,
  FormTextareaProps
>(({ label, error, required, className, id, ...props }, ref) => {
  const fieldId = id || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="form-label">
        {label}
        {required && (
          <span className="text-saffron-400 ml-1" aria-hidden="true">*</span>
        )}
      </label>
      <textarea
        ref={ref}
        id={fieldId}
        rows={4}
        className={cn(
          "form-input resize-none",
          error && "border-red-500/50 focus:border-red-500/70",
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
FormTextarea.displayName = "FormTextarea";

// ── Select ───────────────────────────────────────────────────────────────────
interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  required?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, required, options, placeholder, className, id, ...props }, ref) => {
    const fieldId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1.5">
        <label htmlFor={fieldId} className="form-label">
          {label}
          {required && (
            <span className="text-saffron-400 ml-1" aria-hidden="true">*</span>
          )}
        </label>
        <select
          ref={ref}
          id={fieldId}
          className={cn(
            "form-input appearance-none cursor-pointer",
            error && "border-red-500/50 focus:border-red-500/70",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              style={{ backgroundColor: "#0d1b4b", color: "#fff" }}
            >
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p id={`${fieldId}-error`} className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormSelect.displayName = "FormSelect";

// ── Success screen ────────────────────────────────────────────────────────────
export function FormSuccess({
  referenceId,
  formType,
  onReset,
}: {
  referenceId: string;
  formType: string;
  onReset: () => void;
}) {
  const copyReferenceId = async () => {
    try {
      await navigator.clipboard.writeText(referenceId);
    } catch {
      // fallback is not required for this flow
    }
  };

  return (
    <div
      className="rounded-3xl p-8 md:p-12 text-center"
      style={{
        background:
          "linear-gradient(135deg,rgba(200,150,44,0.08),rgba(13,27,75,0.6))",
        border: "1px solid rgba(200,150,44,0.2)",
      }}
      role="status"
      aria-live="polite"
    >
      {/* Check icon */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{
          background: "rgba(200,150,44,0.15)",
          border: "2px solid rgba(200,150,44,0.4)",
        }}
      >
        <svg className="w-8 h-8" fill="none" stroke="#c8962c" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <p className="text-gold-400 text-xs uppercase tracking-[0.2em] font-medium mb-4">
        ॐ नमो भगवते वासुदेवाय
      </p>
      <h3
        className="text-2xl md:text-3xl font-bold text-white mb-3"
        style={{ fontFamily: "'Playfair Display',serif" }}
      >
        Thank You for Being Part of the Journey
      </h3>
      <p className="text-white/60 text-sm mb-6">
        Your {formType} has been received. Our team will review and connect with you.
      </p>

      {/* Reference ID */}
      <div
        className="inline-block rounded-2xl px-8 py-4 mb-6"
        style={{
          background: "rgba(200,150,44,0.1)",
          border: "1px solid rgba(200,150,44,0.25)",
        }}
      >
        <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
          Your Reference ID
        </p>
        <p
          className="text-gold-400 text-xl font-bold"
          style={{ fontFamily: "'Courier New',monospace" }}
        >
          {referenceId}
        </p>
        <button
          type="button"
          onClick={copyReferenceId}
          className="mt-3 text-xs px-3 py-1.5 rounded-full border border-gold-500/30 text-gold-400 hover:bg-gold-500/10 transition-colors"
        >
          Copy Reference ID
        </button>
        <p className="text-white/30 text-xs mt-1">Keep this for your records</p>
      </div>

      <p className="text-white/40 text-xs mb-6 max-w-sm mx-auto">
        An acknowledgement email has been sent to your registered email address.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button onClick={onReset} className="btn-secondary text-xs py-2.5 px-5">
          Submit Another
        </button>
        <a href="/" className="btn-primary text-xs py-2.5 px-5">
          Return Home
        </a>
      </div>
    </div>
  );
}

// ── Error alert ───────────────────────────────────────────────────────────────
export function FormError({ message }: { message: string }) {
  return (
    <div
      className="rounded-xl px-4 py-3 flex items-start gap-3"
      style={{
        background: "rgba(239,68,68,0.08)",
        border: "1px solid rgba(239,68,68,0.2)",
      }}
      role="alert"
    >
      <svg
        className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <p className="text-red-400 text-sm">{message}</p>
    </div>
  );
}

// ── Submit button ─────────────────────────────────────────────────────────────
export function SubmitButton({
  loading,
  label,
  loadingLabel = "Submitting...",
}: {
  loading: boolean;
  label: string;
  loadingLabel?: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="btn-primary w-full py-4 text-sm"
      aria-busy={loading}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {loadingLabel}
        </span>
      ) : (
        label
      )}
    </button>
  );
}
