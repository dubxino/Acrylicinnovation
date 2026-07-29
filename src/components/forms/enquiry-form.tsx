"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { FieldErrors } from "react-hook-form";
import { services } from "@/config/services";
import {
  enquirySchema,
  type EnquiryFormInput,
  type EnquirySubmission,
} from "@/lib/validations/enquiry";
import type {
  EnquiryApiError,
  EnquiryApiSuccess,
} from "@/types/enquiry";

const fieldClass =
  "mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-950 outline-none transition-colors placeholder:text-neutral-600 focus:border-accent focus:ring-2 focus:ring-accent/15 aria-invalid:border-red-600 aria-invalid:ring-red-600/10";

const visibleFields = [
  "name",
  "company",
  "email",
  "phone",
  "service",
  "projectLocation",
  "message",
  "consent",
] as const;

type VisibleField = (typeof visibleFields)[number];

const fieldIds: Record<VisibleField, string> = {
  name: "full-name",
  company: "company",
  email: "email",
  phone: "phone",
  service: "service",
  projectLocation: "project-location",
  message: "message",
  consent: "consent",
};

const fieldLabels: Record<VisibleField, string> = {
  name: "Full name",
  company: "Company name",
  email: "Email",
  phone: "Phone number",
  service: "Required service",
  projectLocation: "Project location",
  message: "Project description",
  consent: "Privacy consent",
};

type FormStatus =
  | { type: "idle"; message: "" }
  | { type: "error"; message: string; fields?: VisibleField[] }
  | { type: "success"; message: string };

function RequiredIndicator() {
  return (
    <>
      <span aria-hidden="true" className="text-accent">
        *
      </span>
      <span className="sr-only"> required</span>
    </>
  );
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className="mt-2 text-sm text-red-700">
      {message}
    </p>
  );
}

function isVisibleField(value: string): value is VisibleField {
  return visibleFields.includes(value as VisibleField);
}

export function EnquiryForm() {
  const pathname = usePathname();
  const router = useRouter();
  const [submissionLocked, setSubmissionLocked] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormInput, unknown, EnquirySubmission>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      projectLocation: "",
      message: "",
      sourcePage: "",
      consent: false,
      website: "",
    },
  });

  async function onSubmit(values: EnquirySubmission) {
    if (submissionLocked) {
      return;
    }

    setSubmissionLocked(true);
    clearErrors();
    setFormStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, sourcePage: pathname }),
      });

      const data = (await response.json()) as
        | EnquiryApiSuccess
        | EnquiryApiError;

      if (!response.ok || !data.ok) {
        let firstInvalidField: VisibleField | undefined;
        const invalidFields: VisibleField[] = [];

        if (!data.ok && data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (isVisibleField(field) && messages[0]) {
              firstInvalidField ??= field;
              invalidFields.push(field);
              setError(field, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }

        setFormStatus({
          type: "error",
          message: data.ok
            ? "The enquiry could not be submitted. Please try again."
            : data.message,
          fields: invalidFields,
        });
        if (firstInvalidField) {
          setFocus(firstInvalidField);
        }
        return;
      }

      setFormStatus({
        type: "success",
        message: "Enquiry received. Redirecting to your confirmation…",
      });
      router.push(`/thank-you?ref=${encodeURIComponent(data.reference)}`);
    } catch {
      setFormStatus({
        type: "error",
        message:
          "The enquiry could not be submitted. Check your connection and try again.",
      });
    } finally {
      setSubmissionLocked(false);
    }
  }

  function onInvalid(validationErrors: FieldErrors<EnquiryFormInput>) {
    const invalidFields = visibleFields.filter(
      (field) => validationErrors[field],
    );
    const errorCount = invalidFields.length;

    setFormStatus({
      type: "error",
      message:
        errorCount === 1
          ? "Please review the highlighted field and try again."
          : `Please review the ${errorCount} highlighted fields and try again.`,
      fields: invalidFields,
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="grid gap-6"
      noValidate
      aria-busy={isSubmitting}
    >
      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {isSubmitting ? "Submitting your enquiry. Please wait." : ""}
      </p>

      {formStatus.type !== "idle" ? (
        <div
          role={formStatus.type === "error" ? "alert" : "status"}
          aria-live={formStatus.type === "error" ? "assertive" : "polite"}
          aria-atomic="true"
          className={`border-l-2 px-4 py-3 text-sm leading-6 ${
            formStatus.type === "error"
              ? "border-red-600 bg-red-50 text-red-900"
              : "border-accent bg-accent-soft/55 text-neutral-800"
          }`}
        >
          <p>{formStatus.message}</p>
          {formStatus.type === "error" && formStatus.fields?.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {formStatus.fields.map((field) => (
                <li key={field}>
                  <a
                    href={`#${fieldIds[field]}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setFocus(field);
                    }}
                    className="font-semibold underline underline-offset-4"
                  >
                    Review {fieldLabels[field]}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="full-name" className="text-sm font-semibold text-neutral-800">
            Full name <RequiredIndicator />
          </label>
          <input
            id="full-name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-semibold text-neutral-800">
            Company name
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={fieldClass}
            {...register("company")}
          />
          <FieldError id="company-error" message={errors.company?.message} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-neutral-800">
            Email <RequiredIndicator />
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-neutral-800">
            Phone number <RequiredIndicator />
          </label>
          <input
            id="phone"
            type="tel"
            required
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={fieldClass}
            {...register("phone")}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold text-neutral-800">
            Required service
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={fieldClass}
            {...register("service")}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={errors.service?.message} />
        </div>
        <div>
          <label
            htmlFor="project-location"
            className="text-sm font-semibold text-neutral-800"
          >
            Project location
          </label>
          <input
            id="project-location"
            type="text"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.projectLocation)}
            aria-describedby={
              errors.projectLocation ? "project-location-error" : undefined
            }
            className={fieldClass}
            {...register("projectLocation")}
          />
          <FieldError
            id="project-location-error"
            message={errors.projectLocation?.message}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-neutral-800">
          Project description <RequiredIndicator />
        </label>
        <textarea
          id="message"
          rows={7}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "message-help message-error" : "message-help"
          }
          className={fieldClass}
          placeholder="Tell us what you need, where it will be used, and any dimensions or timing information you already have."
          {...register("message")}
        />
        <p id="message-help" className="mt-2 text-xs text-neutral-500">
          Maximum 3,000 characters. Do not include passwords or payment details.
        </p>
        <FieldError id="message-error" message={errors.message?.message} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-neutral-600">
          <input
            id="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 accent-teal-700"
            {...register("consent")}
          />
          <span>
            I agree that Acrylic Innovations may use these details to respond to
            my enquiry. <RequiredIndicator /> See the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError id="consent-error" message={errors.consent?.message} />
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <input type="hidden" {...register("sourcePage")} />

      <div>
        <button
          type="submit"
          disabled={
            isSubmitting || submissionLocked || formStatus.type === "success"
          }
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:bg-accent disabled:cursor-wait disabled:border-neutral-600 disabled:bg-neutral-600"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
              Sending enquiry…
            </>
          ) : (
            "Send Enquiry"
          )}
        </button>
      </div>
    </form>
  );
}
