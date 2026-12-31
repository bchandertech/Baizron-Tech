import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  Megaphone,
  PanelsTopLeft,
  PenTool,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetailPage } from "@/config/service-detail-pages";
import { isLocalPreview } from "@/config/site";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import styles from "./service-detail-page.module.css";

const visualIcons = {
  automation: Workflow,
  integration: Bot,
  website: PanelsTopLeft,
  application: Code2,
  seo: Search,
  marketing: Megaphone,
  ux: PanelsTopLeft,
  branding: PenTool,
} satisfies Record<ServiceDetailPage["visual"], LucideIcon>;

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function ServiceDetailPage({ page }: { page: ServiceDetailPage }) {
  const VisualIcon = visualIcons[page.visual];
  const isDiscovery = page.readiness === "approved-discovery";

  return (
    <>
      <a className={shellStyles.skipLink} href="#service-main">
        Skip to service content
      </a>
      <Header activePage="services" />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <main id="service-main" tabIndex={-1}>
        <section className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/services">Services</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{page.schemaName}</span>
              </nav>
              <p className={styles.eyebrow}>{page.heroEyebrow}</p>
              {isDiscovery && (
                <span className={styles.discoveryBadge}>
                  Discovery / pilot availability
                </span>
              )}
              <h1>{page.heroTitle}</h1>
              <p className={styles.heroLead}>{page.heroLead}</p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/contact">
                  Discuss this service{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
                <Link
                  className={styles.secondaryButton}
                  href={page.categoryHref}
                >
                  Explore {page.category}
                </Link>
              </div>
            </div>
            <div className={`${styles.visual} ${styles[page.visual]}`}>
              <span className={styles.visualGlow} aria-hidden="true" />
              <div className={styles.visualCore}>
                <VisualIcon aria-hidden="true" size={54} strokeWidth={1.35} />
              </div>
              <span className={styles.visualLabel}>{page.category}</span>
              <span className={styles.visualStatus}>
                {isDiscovery ? "DISCOVERY / PILOT" : "CONFIRMED SERVICE"}
              </span>
            </div>
          </div>
        </section>

        <section className={styles.introduction}>
          <div className={styles.container}>
            <div className={styles.answerBlock}>
              <span>ANSWER-FIRST OVERVIEW</span>
              <h2>{page.schemaName}: what it solves</h2>
              <p>{page.answerFirst}</p>
            </div>
            <div className={styles.categoryLink}>
              <span>CORE SERVICE CATEGORY</span>
              <Link href={page.categoryHref}>{page.category}</Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Business problems"
              title="When this service is useful."
              copy="A focused engagement begins with the operational or commercial problem—not a generic list of features."
            />
            <div className={styles.problemGrid}>
              {page.problems.map((problem) => (
                <article
                  className={`siteCard ${styles.problemCard}`}
                  key={problem}
                >
                  <Check aria-hidden="true" size={18} />
                  <p>{problem}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ivory}`}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Capabilities"
              title="What can be included."
              copy="The exact scope is agreed around the business need, existing systems and available evidence."
            />
            <div className={styles.capabilityGrid}>
              {page.capabilities.map((capability) => (
                <article
                  className={`siteCard ${styles.capabilityCard}`}
                  key={capability}
                >
                  <span>
                    <Check aria-hidden="true" size={16} />
                  </span>
                  <h3>{capability}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Customer benefits"
              title="The practical value of a well-scoped engagement."
            />
            <div className={styles.benefitGrid}>
              {page.benefits.map((benefit, index) => (
                <article key={benefit}>
                  <span>0{index + 1}</span>
                  <p>{benefit}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ivory}`}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Use cases"
              title="How the service can support real work."
            />
            <div className={styles.useCaseGrid}>
              {page.useCases.map(({ title, description }) => (
                <article
                  className={`siteCard ${styles.useCaseCard}`}
                  key={title}
                >
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.deliverableGrid}>
              <div>
                <SectionHeading
                  eyebrow="Expected deliverables"
                  title="What a scoped engagement can produce."
                  copy="Deliverables depend on the agreed project scope and are confirmed before implementation."
                />
                <ul className={styles.deliverableList}>
                  {page.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <Check aria-hidden="true" size={16} /> {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.techBlock}>
                <span>RELEVANT TECHNOLOGY EXPERTISE</span>
                <h2>Tools and capabilities considered around the need.</h2>
                <ul>
                  {page.technology.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.dark}`}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Engagement process"
              title="A clear path from requirement to next step."
              copy="The exact stages and acceptance criteria are agreed for the project."
            />
            <ol className={styles.processGrid}>
              {page.process.map(({ title, description }, index) => (
                <li key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Genuine differentiators"
              title="How Baizron approaches this service."
            />
            <div className={styles.differentiatorGrid}>
              {page.differentiators.map(({ title, description }) => (
                <article
                  className={`siteCard ${styles.differentiatorCard}`}
                  key={title}
                >
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ivory}`}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Related services"
              title="Continue with the most relevant capability."
            />
            <div className={styles.relatedGrid}>
              {page.related.map(({ title, href }) => (
                <Link href={href} key={title}>
                  <span>{title}</span>
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title={`Questions about ${page.schemaName}.`}
            />
            <div className={styles.faqGrid}>
              {page.faqs.map(([question, answer]) => (
                <details className="siteCard" key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.container}>
            <div>
              <span>START WITH A CLEAR REQUIREMENT</span>
              <h2>Discuss your {page.schemaName.toLowerCase()} project.</h2>
              <p>
                Share the business problem, existing systems and desired
                outcome. The next step can begin with a focused discovery
                conversation.
              </p>
            </div>
            <Link className={styles.primaryButton} href="/contact">
              Discuss Your Project <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
