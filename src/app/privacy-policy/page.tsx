import type { Metadata } from "next";
import { siteChannels, siteConfig, siteIdentity } from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import styles from "./privacy-policy.module.css";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Privacy Policy | Baizron Technology",
  description:
    "How Baizron Technology processes information submitted through its website enquiry form.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Baizron Technology",
    description:
      "How Baizron Technology processes information submitted through its website enquiry form.",
    type: "website",
    siteName: siteIdentity.name,
    url: "/privacy-policy",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Baizron Technology",
    description:
      "How Baizron Technology processes information submitted through its website enquiry form.",
    images: [defaultSocialImage.url],
  },
};

export default function PrivacyPolicyPage() {
  const retention = siteConfig.retentionPeriod.value;
  const abuseRetention = siteConfig.abusePreventionRetention.value;
  const phone = siteChannels.publicContactVisibility.phone
    ? siteConfig.phone.value
    : null;
  const email = siteChannels.publicContactVisibility.email
    ? siteConfig.email.value
    : null;

  return (
    <>
      <a className={shellStyles.skipLink} href="#privacy-main">
        Skip to content
      </a>
      <Header activePage="privacy" />
      <main id="privacy-main" className={styles.main} tabIndex={-1}>
        <article className={styles.policy}>
          <span className={styles.eyebrow}>BAIZRON TECHNOLOGY</span>
          <h1>Privacy Policy</h1>
          <p className={styles.updated}>Website enquiry information</p>
          <p>
            This page describes how {siteIdentity.name} handles information
            submitted through the website enquiry form. It describes current
            website processing and does not claim certification or compliance
            with a particular privacy law.
          </p>

          <h2>Information you submit</h2>
          <p>
            The enquiry form requests your name, company, business email,
            telephone number, service of interest, project requirements, and
            confirmation that you agree to the stated use of those details.
            Please do not include passwords, payment details, health
            information, or other sensitive information in the form.
          </p>

          <h2>How the information is used</h2>
          <p>
            The form information is used to review and respond to your project
            enquiry, identify the requested service, and send the enquiry to
            {` ${siteIdentity.name}'s `}business inbox. The service does not
            currently save enquiry content in a Baizron website database or use
            it for automated marketing.
          </p>

          <h2>Service providers and technical processing</h2>
          <p>
            Enquiry content is sent through Resend&apos;s email delivery API to
            the configured business inbox. Resend and the email provider for
            that inbox process the information as part of delivering and storing
            the message, subject to their own terms and retention practices. The
            website hosting provider processes request and connection data to
            operate the site.
          </p>
          <p>
            Upstash Redis is used for spam rate limiting and duplicate
            submission prevention. It stores a keyed hash derived from the
            request IP for up to{" "}
            {Math.ceil(abuseRetention.rateLimitWindowSeconds / 60)} minutes and
            a hashed submission identifier and keyed digest of normalized
            enquiry fields for up to{" "}
            {Math.ceil(abuseRetention.idempotencyWindowSeconds / 3600)} hours;
            these values do not contain the enquiry text. The site validates
            consent for each submission but does not separately retain the
            consent flag. It does not use these systems to classify leads,
            summarize requirements, connect to a CRM, or draft AI responses.
          </p>

          <h2>Retention</h2>
          <p>
            Enquiry records are intended to be retained for{" "}
            {retention.periodDays} days from {retention.calculationBasis}.
            Exceptions may apply to:
          </p>
          <ul>
            {retention.exceptions.map((exception) => (
              <li key={exception}>{exception}</li>
            ))}
          </ul>
          <p>
            The website does not automatically delete or anonymize email
            records. The {retention.periodDays}-day retention policy therefore
            requires manual handling of mailbox records; copies retained by
            email providers may follow their own retention practices. Rate-limit
            and duplicate prevention records have the shorter expiration periods
            described above.
          </p>

          <h2>Your requests</h2>
          <p>
            You may contact {siteIdentity.name} to ask about, correct, or
            request deletion of information you submitted, or to withdraw
            consent for further handling of an enquiry. Requests are reviewed in
            light of active work, contractual records, legal requirements, and
            disputes. To make a privacy-related request,
            {email ? (
              <>
                {" "}
                email <a href={`mailto:${email}`}>{email}</a>
              </>
            ) : phone ? (
              <>
                {" "}
                call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
              </>
            ) : (
              " use the website contact form"
            )}
            . Do not include additional sensitive information in a request.
          </p>

          <h2>Security and changes</h2>
          <p>
            The form uses server-side validation, transport to configured
            service providers, rate limiting, and duplicate submission checks.
            No internet service can be described as risk-free. This page will be
            updated if the website&apos;s enquiry processing materially changes.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
