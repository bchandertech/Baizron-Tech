"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { serviceCatalogue, siteConfig } from "@/config/site";
import { EnquirySuccessCard } from "@/components/forms/enquiry-success-card";
import {
  validateEnquiryContactFields,
  type EnquiryContactFieldErrors,
} from "@/lib/enquiry-validation";
import styles from "./homepage.module.css";

type SubmissionState =
  | { status: "idle" | "submitting"; message: "" }
  | { status: "success" | "error"; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function EnquiryForm() {
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<EnquiryContactFieldErrors>({});
  const submissionId = useRef<{ id: string; signature: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors = validateEnquiryContactFields(
      values.get("fullName"),
      values.get("email"),
      values.get("phone"),
      values.get("consent") === "on",
    );
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }

    const payload = {
      fullName: values.get("fullName"),
      companyName: values.get("companyName"),
      email: values.get("email"),
      phone: values.get("phone"),
      serviceId: values.get("serviceId"),
      requirements: values.get("requirements"),
      source: "homepage",
      consent: values.get("consent") === "on",
      websiteUrl: values.get("websiteUrl"),
    };
    const signature = JSON.stringify(payload);

    let currentSubmission = submissionId.current;
    if (currentSubmission?.signature !== signature) {
      currentSubmission = {
        id: crypto.randomUUID(),
        signature,
      };
      submissionId.current = currentSubmission;
    }

    setSubmission({ status: "submitting", message: "" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          submissionId: currentSubmission.id,
        }),
        signal: AbortSignal.timeout(25_000),
      });
      const result: unknown = await response.json().catch(() => null);

      if (!response.ok || !isRecord(result) || result.accepted !== true) {
        if (
          response.status === 409 &&
          isRecord(result) &&
          result.code === "idempotency_conflict"
        ) {
          submissionId.current = null;
        }
        throw new Error(
          (isRecord(result) && typeof result.message === "string"
            ? result.message
            : null) ?? "We could not submit your enquiry. Please try again.",
        );
      }

      form.reset();
      submissionId.current = null;
      setSubmission({
        status: "success",
        message: "",
      });
    } catch (error) {
      setSubmission({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not submit your enquiry. Please try again.",
      });
    }
  }

  return (
    <div className={styles.formCard} id="hero-enquiry">
      <div className={styles.formHeading}>
        <h2>Tell Us About Your Project</h2>
        <p>
          Share your requirements and our engineering team will review your
          project scope. {siteConfig.firstReplyTarget.value.publicMessage}
        </p>
      </div>
      <form className={styles.enquiryForm} noValidate onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <label>
            <span className={styles.fieldLabel}>
              Full Name <span aria-hidden="true">*</span>
            </span>
            <input
              aria-describedby={
                fieldErrors.fullName ? "homepage-fullName-error" : undefined
              }
              aria-invalid={Boolean(fieldErrors.fullName)}
              autoComplete="name"
              maxLength={100}
              name="fullName"
              placeholder="Enter your full name"
              required
            />
            {fieldErrors.fullName && (
              <small className={styles.fieldError} id="homepage-fullName-error">
                {fieldErrors.fullName}
              </small>
            )}
          </label>
          <label>
            <span className={styles.fieldLabel}>Company Name</span>
            <input
              autoComplete="organization"
              maxLength={120}
              name="companyName"
              placeholder="Enter your company name"
            />
          </label>
          <label>
            <span className={styles.fieldLabel}>
              Email Address <span aria-hidden="true">*</span>
            </span>
            <input
              aria-describedby={
                fieldErrors.email ? "homepage-email-error" : undefined
              }
              aria-invalid={Boolean(fieldErrors.email)}
              autoComplete="email"
              maxLength={254}
              name="email"
              placeholder="Enter your email address"
              required
              type="email"
            />
            {fieldErrors.email && (
              <small className={styles.fieldError} id="homepage-email-error">
                {fieldErrors.email}
              </small>
            )}
          </label>
          <label>
            <span className={styles.fieldLabel}>
              Phone Number <span aria-hidden="true">*</span>
            </span>
            <input
              aria-describedby={
                fieldErrors.phone ? "homepage-phone-error" : undefined
              }
              aria-invalid={Boolean(fieldErrors.phone)}
              autoComplete="tel"
              maxLength={30}
              name="phone"
              placeholder="Enter your phone number"
              required
              type="tel"
            />
            {fieldErrors.phone && (
              <small className={styles.fieldError} id="homepage-phone-error">
                {fieldErrors.phone}
              </small>
            )}
          </label>
        </div>
        <label>
          <span className={styles.fieldLabel}>
            Service of Interest{" "}
            <span className={styles.optional}>(optional)</span>
          </span>
          <select defaultValue="" name="serviceId">
            <option value="">Select a service</option>
            {serviceCatalogue.map((category) => (
              <optgroup key={category.id} label={category.name}>
                {category.services
                  .filter(
                    (service) =>
                      service.readiness === "approved-ready" ||
                      service.readiness === "approved-discovery",
                  )
                  .map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          <span className={styles.fieldLabel}>Project Requirements</span>
          <textarea
            maxLength={2000}
            name="requirements"
            placeholder="Tell us about your project, goals, or requirements..."
            rows={3}
          />
        </label>
        <label
          className={styles.consent}
          aria-describedby={
            fieldErrors.consent ? "homepage-consent-error" : undefined
          }
        >
          <input
            aria-invalid={Boolean(fieldErrors.consent)}
            name="consent"
            required
            type="checkbox"
          />
          <span>
            I agree that Baizron Technology may use these details to respond to
            my enquiry. See the{" "}
            <Link href="/privacy-policy" rel="noreferrer" target="_blank">
              Privacy Policy
            </Link>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        {fieldErrors.consent && (
          <small className={styles.fieldError} id="homepage-consent-error">
            {fieldErrors.consent}
          </small>
        )}
        <div aria-hidden="true" className={styles.honeypot}>
          <label>
            Leave this field blank
            <input
              autoComplete="off"
              name="websiteUrl"
              tabIndex={-1}
              type="text"
            />
          </label>
        </div>
        <button
          className={styles.formSubmit}
          disabled={submission.status === "submitting"}
          type="submit"
        >
          {submission.status === "submitting"
            ? "Submitting..."
            : "Let's Discuss Your Project"}
          {submission.status !== "submitting" && (
            <ArrowRight aria-hidden="true" size={17} />
          )}
        </button>
        {submission.status === "success" ? (
          <EnquirySuccessCard />
        ) : submission.message ? (
          <p
            aria-live="polite"
            className={styles.formStatus}
            data-status={submission.status}
            role={submission.status === "error" ? "alert" : "status"}
          >
            {submission.message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
