import type { Metadata } from "next";
import Link from "next/link";
import {
  isIndexableDeployment,
  isLocalPreview,
  siteChannels,
  siteConfig,
  siteIdentity,
} from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import styles from "./terms-and-conditions.module.css";
import policyStyles from "../privacy-policy/privacy-policy.module.css";

const termsTitle = "Terms & Conditions | Baizron Technology";
const termsDescription =
  "Read Baizron Technology's Terms & Conditions covering website usage, digital services, AI solutions, intellectual property and project agreements.";
const termsCanonical = "https://baizron.com/terms-and-conditions";
const isIndexable = isIndexableDeployment();

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: termsTitle,
  description: termsDescription,
  alternates: {
    canonical: termsCanonical,
  },
  openGraph: {
    title: termsTitle,
    description: termsDescription,
    type: "website",
    siteName: siteIdentity.name,
    url: termsCanonical,
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: termsTitle,
    description: termsDescription,
    images: [defaultSocialImage.url],
  },
  robots: {
    index: isIndexable,
    follow: isIndexable,
    googleBot: {
      index: isIndexable,
      follow: isIndexable,
    },
  },
};

const termsSections = [
  {
    heading: "Introduction and acceptance",
    paragraphs: [
      "These Terms and Conditions apply to your use of the Baizron Technology website and the information made available through it. Baizron Technology is the trading name used by Bhuvan Chander, an individual operating this website and, where agreed, providing technology services.",
      "By browsing or using the website, you agree to these general Terms. Submitting an enquiry or requesting a quotation does not create a paid service agreement or obligate either party to begin a project.",
      "A project begins only when the scope and commercial terms are recorded in a proposal or project agreement accepted by both parties. That agreement may cover deliverables, fees, milestones, timelines, revisions, intellectual property, hosting, support, confidentiality, cancellation, and other project-specific matters.",
      "For project-specific commercial matters, the accepted project agreement will prevail over these website Terms to the extent of a conflict. These website Terms continue to apply to general use of the website and to matters not governed by the agreement.",
    ],
  },
  {
    heading: "Website use and acceptable use",
    paragraphs: [
      "You must use the website only for lawful purposes and in a manner that respects applicable law and the rights of others.",
      "Legitimate search engines and other public indexing services may crawl and index publicly available website content.",
      "You must not attempt unauthorized access, interfere with or disrupt the website or its systems, misuse or overload an enquiry form, introduce malicious code, evade security controls, impersonate another person or organization, scrape or collect data without permission, or use credentials and resources contrary to their lawful purpose.",
      "You must not use the website or related software for fraud, unlawful surveillance, harmful automated activity, infringement, spam, or any abusive or deceptive purpose.",
      "We may restrict or suspend website access when reasonably necessary to protect users, systems, confidential information, or legal rights, and may take appropriate action under applicable law.",
    ],
  },
  {
    heading: "Scope of services",
    paragraphs: [
      "Baizron Technology may provide software and website development, AI integration and automation, search optimization, AI search and answer-engine optimization, digital marketing, design, consulting, maintenance, and related services.",
      "Website descriptions and examples are general information, not a quotation, guaranteed deliverable, or promise that every service is available for a particular project.",
      "No deliverable or dependency is included unless it is identified in the accepted project agreement.",
    ],
  },
  {
    heading: "Proposals, quotations, and agreements",
    paragraphs: [
      "A proposal or written project agreement may state the scope, deliverables, exclusions, assumptions, dependencies, fees, payment milestones, timeline, review process, revision entitlement, and acceptance criteria.",
      "A quotation remains valid only for the period stated in it. Acceptance must be recorded through the method stated in the proposal or otherwise confirmed in mutually accepted writing.",
      "Work outside the agreed scope should be treated as a scope change. It requires written approval and may result in additional charges and revised timelines.",
    ],
  },
  {
    heading: "Client responsibilities",
    paragraphs: [
      "The client is responsible for providing accurate information and for supplying materials, access, decisions, and feedback that the client is authorized to provide.",
      "The client must identify authorized representatives and obtain required permissions for all information, content, credentials, third-party accounts, and integrations used in a project.",
      "The client is responsible for backing up project materials and credentials where required by the project agreement, and for ensuring that content and systems are lawful and appropriately licensed.",
      "Delayed or missing content, approvals, feedback, access, or responses from third-party providers may delay milestones and change delivery dates or agreed costs.",
    ],
  },
  {
    heading: "Payments, invoices, and taxes",
    paragraphs: [
      "Project pricing and currency are determined by the applicable quotation or accepted written project agreement.",
      "Advance payments and payment milestones are determined separately for each project. Invoices, due dates, approved expenses, taxes, payment methods, and any applicable late-payment consequences are governed by the project agreement and applicable law.",
      "If an invoice is overdue, reasonable notice may be given and work may be paused or withheld to the extent permitted by the project agreement and applicable law. The operator may recover legally permitted charges for work performed, approved expenses, and handover preparation.",
    ],
  },
  {
    heading: "Project timelines, revisions, and scope changes",
    paragraphs: [
      "Delivery timelines depend on the approved scope, client cooperation, timely content and approvals, access to systems, third-party dependencies, and agreed milestones.",
      "Revisions are limited to the scope and revision arrangements in the accepted project agreement. The client must review deliverables and provide consolidated, material feedback within any agreed review period.",
      "Requests outside the agreed scope require separate written approval. Additional work may result in additional charges and a revised timeline.",
      "Missed content, approvals, access, feedback, or third-party dependencies may extend delivery dates by a reasonable period affected by the delay.",
    ],
  },
  {
    heading: "Cancellation and refunds",
    paragraphs: [
      "Cancellation and termination rights, notice requirements, and handover arrangements are governed by the accepted project agreement and applicable law.",
      "Where cancellation occurs, payment may be due for completed work, delivered milestones, approved expenses, non-refundable third-party charges already lawfully incurred, and reasonable work required for handover, subject to the project agreement and applicable law.",
      "Refunds, where legally and contractually applicable, are assessed against completed work, approved expenses, third-party commitments, and the accepted agreement. These website Terms do not promise an unconditional refund or automatic forfeiture of payments.",
    ],
  },
  {
    heading: "Intellectual property and ownership",
    paragraphs: [
      "Each party retains ownership of intellectual property, tools, reusable components, libraries, frameworks, processes, and materials that it owned or developed independently before or outside the project.",
      "Pre-existing Baizron Technology materials may be licensed to the client for agreed use rather than transferred. Third-party software and materials remain subject to their respective licences.",
      "Ownership or licence terms for project deliverables, source code, design files, configurations, documentation, domains, hosting, and handover files are governed by the accepted written agreement and agreed payment conditions.",
      "Source code or intellectual property is transferred only as expressly stated in the agreement and after applicable payment conditions are satisfied.",
      "AI-generated output may not have exclusive intellectual property rights. Ownership and permitted use of AI output are subject to applicable law, third-party provider terms, and the accepted project agreement.",
      "Client-provided materials remain the client's responsibility. The client warrants that it has, or has obtained, the rights and permissions needed to use and authorize use of those materials.",
      "Baizron Technology may use a project's name or non-confidential visual result only with appropriate client permission. Client names, logos, confidential materials, or project details will not be publicly displayed without permission.",
    ],
  },
  {
    heading: "Confidentiality and data protection",
    paragraphs: [
      "Confidential information means non-public information disclosed for a project and reasonably identified as confidential or understood to be confidential.",
      "Each party must use confidential information only for the project and protect it reasonably in accordance with the accepted agreement and applicable law. The agreement may state specific retention, security, access, and return obligations.",
      "Website enquiry information is handled as described in the linked Privacy Policy. Please do not submit passwords, payment credentials, or unnecessary sensitive information through the general enquiry form.",
      "Confidentiality duties do not apply where information is lawfully public, already known, independently developed, or required to be disclosed by law.",
    ],
  },
  {
    heading: "Third-party tools, APIs, and integrations",
    paragraphs: [
      "A project may use third-party software, APIs, hosting, domain services, analytics, design tools, payment systems, subscriptions, or AI providers.",
      "These providers are separate from Baizron Technology and may apply their own terms, licences, fees, usage limits, service changes, suspension rules, and availability conditions.",
      "Domain ownership, hosting, renewals, account access, subscriptions, licence fees, and associated expenses follow the accepted project agreement.",
      "Interruptions, changes, suspension, security incidents, or discontinued features caused by a third-party provider are outside the operator's reasonable control unless the agreement expressly assigns a responsibility.",
      "The project agreement will identify material dependencies and responsibilities for approval, configuration, payment, renewal, credentials, and recovery.",
    ],
  },
  {
    heading: "AI integration, agents, and automation",
    paragraphs: [
      "AI tools, agents, and automated features are included only when identified in an accepted written project agreement.",
      "AI-generated output may be inaccurate, incomplete, inconsistent, or unsuitable for a particular use. The client must review output and have appropriate human oversight before relying on or publishing it.",
      "AI output is not professional legal, medical, financial, tax, or other regulated advice. It must not be the sole basis for a consequential decision.",
      "Where an agreed AI feature is provided, Baizron Technology will not use customer inputs or generated outputs to train or improve Baizron Technology's AI models, services, or features.",
      "Before customer information is processed by an agreed third-party AI provider, Baizron Technology will require appropriate provider policies, contractual protections, and technical configurations that prevent customer inputs or generated outputs from being used to train or improve provider models, features, or services.",
      "Inputs and outputs may be processed only as necessary to provide, maintain, secure, and troubleshoot the agreed AI service. Such processing does not permit training or improvement.",
      "No statement on this website represents that a particular AI feature or provider safeguard is already active. The actual feature, data access, provider, retention settings, and configuration must be verified and recorded in the project agreement.",
    ],
  },
  {
    heading: "SEO and digital marketing results",
    paragraphs: [
      "Search rankings, traffic, advertising performance, leads, conversions, and revenue depend on factors that may be outside our control, including search engine and platform rules, competition, budgets, market conditions, and customer behaviour.",
      "SEO, AEO, GEO, digital marketing, rankings, traffic, leads, conversions, sales, and revenue are not guaranteed.",
      "Any agreed work, reporting, metrics, or success criteria must be expressly stated in the written project agreement.",
    ],
  },
  {
    heading: "Website maintenance and ongoing support",
    paragraphs: [
      "Maintenance and ongoing support are included only when agreed in writing.",
      "The project agreement or separate maintenance agreement should state the support period, covered systems, hosting responsibilities, support channels, support hours, response targets, updates, monitoring, backups, exclusions, renewals, and fees.",
      "No lifetime free maintenance, continuous availability, or specific response or resolution time is created by these website Terms.",
    ],
  },
  {
    heading: "Warranties and service limitations",
    paragraphs: [
      "Project-specific acceptance criteria, warranties, correction periods, service levels, and remedies must be stated in the accepted written project agreement.",
      "Website information is provided for general information and may need independent review. Nothing in these Terms excludes a warranty or remedy that cannot lawfully be excluded.",
      "To the extent permitted by law, professional services and website materials are provided without an additional guarantee that every desired commercial result, third-party service, or AI-generated output will be achieved.",
      "We do not warrant absolute security, uninterrupted hosting or internet availability, or the absence of all defects or third-party vulnerabilities.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Liability arising from a project or the use of project deliverables is governed by applicable law and the legally reviewed terms of the accepted project agreement.",
      "To the extent permitted by law, neither party is responsible for a loss that was outside the applicable agreement, indirect or remote, or not reasonably foreseeable. This does not restrict liability or remedies that cannot lawfully be restricted.",
      "No fixed liability cap or blanket exclusion of loss is created by these website Terms.",
      "Customers should retain appropriate backups and review project deliverables, AI output, and third-party integrations before business use.",
    ],
  },
  {
    heading: "Force majeure",
    paragraphs: [
      "Neither party is responsible for delay or failure caused by events outside that party's reasonable control, including natural disasters, utility or infrastructure failure, cyber incidents, labour disruption, government action, network or third-party outages, or changes in an external service.",
      "The affected party should provide reasonable notice and take practical steps to reduce the impact. Project-specific suspension, termination, notice, and handover consequences may be stated in the accepted agreement.",
    ],
  },
  {
    heading: "Termination of services",
    paragraphs: [
      "Reasonable suspension or termination is permitted where contractually provided and subject to applicable notice requirements and law.",
      "Reasons may include overdue agreed invoices, unauthorized scope expansion, misuse or unlawful use of software or credentials, material breach that is not cured within a reasonable opportunity where cure is possible, or an event that makes continued performance reasonably impracticable.",
      "Upon cancellation or termination, payment may be due for completed and approved work, approved expenses, applicable third-party commitments, and reasonable handover work, subject to the project agreement and applicable law.",
      "The project agreement should specify notice, access removal, return or handover of materials, unfinished work, source files, and transition responsibilities. No automatic forfeiture of all payments or unconditional refund is created by these website Terms.",
    ],
  },
  {
    heading: "Governing law and dispute resolution",
    paragraphs: [
      "These website Terms are governed by the applicable laws of India.",
      "Subject to applicable law and mandatory jurisdictional rights, disputes arising from these Terms or use of the website may be subject to the competent courts in Delhi, India.",
      "Before legal action, the parties should attempt reasonable good-faith discussions after written notice. If the dispute remains unresolved, either party may pursue legally available remedies.",
      "This section does not limit mandatory consumer protections, statutory rights, or jurisdictional rights that cannot be contracted away.",
    ],
  },
  {
    heading: "Changes to these Terms",
    paragraphs: [
      "We may update these Terms to reflect changes to the website, services, legal requirements, or business practices.",
      "The published version will identify its effective date. Material changes to these website Terms do not alter an existing project agreement unless the project agreement is changed in writing.",
      "Applicable law may require additional notice or consent for particular changes or data-processing activities. Where required, the updated notice or consent mechanism will be made available before the relevant change takes effect.",
    ],
  },
] as const;

const contactSectionHeading = "Contact information";
const termsSectionHeadings = [
  ...termsSections.map((section) => section.heading),
  contactSectionHeading,
];
const termsContactEmail = siteChannels.publicContactVisibility.email
  ? siteConfig.email.value
  : null;

export default function TermsAndConditionsPage() {
  return (
    <>
      <a className={shellStyles.skipLink} href="#terms-main">
        Skip to terms
      </a>
      <Header activePage="legal" />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <main id="terms-main" className={policyStyles.main} tabIndex={-1}>
        <article className={policyStyles.policy}>
          <span className={policyStyles.eyebrow}>BAIZRON TECHNOLOGY</span>
          <h1>Terms &amp; Conditions</h1>
          <p className={policyStyles.updated}>
            Effective date: December 29, 2026
          </p>
          <p>
            These Terms apply to use of the {siteIdentity.name} website. Any
            project services are governed by the written terms accepted for that
            project. Please also read the{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>

          <nav
            className={styles.contents}
            aria-labelledby="terms-contents-heading"
          >
            <h2 id="terms-contents-heading" className={styles.contentsHeading}>
              Contents
            </h2>
            <ol className={styles.contentsList}>
              {termsSectionHeadings.map((heading, index) => (
                <li key={heading}>
                  <a href={`#terms-section-${index + 1}`}>
                    {index + 1}. {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {termsSections.map((section, index) => (
            <section
              key={section.heading}
              id={`terms-section-${index + 1}`}
              aria-labelledby={`terms-heading-${index + 1}`}
            >
              <h2 id={`terms-heading-${index + 1}`}>
                {index + 1}. {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <section
            id={`terms-section-${termsSectionHeadings.length}`}
            aria-labelledby="terms-heading-contact"
          >
            <h2 id="terms-heading-contact">
              {termsSectionHeadings.length}. {contactSectionHeading}
            </h2>
            <p>
              {termsContactEmail ? (
                <>
                  For questions about these Terms or to send a legal notice,
                  contact Bhuvan Chander, operating under the trading name
                  Baizron Technology, at{" "}
                  <a href={`mailto:${termsContactEmail}`}>
                    {termsContactEmail}
                  </a>
                  .
                </>
              ) : (
                "Contact details remain unverified and are not published until the production guard is satisfied."
              )}{" "}
              These Terms were prepared with assistance from the{" "}
              <a
                href="https://www.termsfeed.com/terms-conditions-generator/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms and Conditions Generator
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
