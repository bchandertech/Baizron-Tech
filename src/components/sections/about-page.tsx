import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Eye,
  FileText,
  Layers3,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { AboutIntelligenceArchitecture } from "./about-intelligence-architecture";
import { Footer } from "../layout/site-footer";
import { Header } from "../layout/site-header";
import styles from "./about-page.module.css";

const expertiseCards = [
  {
    icon: Bot,
    title: "AI Engineering & Integration",
    description:
      "Connect models, business knowledge and existing applications around a clearly defined need.",
    outcome: "More useful information and assistance",
  },
  {
    icon: Workflow,
    title: "Intelligent Business Automation",
    description:
      "Shape approved tools and hand-offs into practical workflows that reduce repetitive coordination.",
    outcome: "Fewer manual hand-offs",
  },
  {
    icon: Code2,
    title: "Modern Software Engineering",
    description:
      "Build maintainable websites and applications around real users, business processes and future change.",
    outcome: "Clear, maintainable digital products",
  },
  {
    icon: Search,
    title: "AI Search & Digital Growth",
    description:
      "Strengthen technical and content foundations for SEO, AEO and GEO across traditional search and AI-assisted discovery.",
    outcome: "More discoverable digital experiences",
  },
] as const;

const collectiveExpertise = [
  {
    icon: Code2,
    title: "Software Engineering",
    experience: "Professional Expertise",
    description:
      "Modern software development, scalable applications and intelligent technology integration.",
  },
  {
    icon: Layers3,
    title: "Design & Branding",
    experience: "14+ Years",
    description:
      "Creative strategy, brand identity and impactful digital experiences.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    experience: "5 Years",
    description:
      "Search visibility, digital strategy and sustainable business growth.",
  },
] as const;

const philosophyStages = [
  {
    icon: Lightbulb,
    title: "Innovate",
    description:
      "Understand the challenge, constraints and people involved before choosing a solution.",
  },
  {
    icon: Code2,
    title: "Build",
    description:
      "Engineer reliable, maintainable systems that fit the way the business works.",
  },
  {
    icon: TrendingUp,
    title: "Transform",
    description:
      "Make practical improvements that help teams work better and support sustainable growth.",
  },
] as const;

const workflowSteps = [
  {
    icon: FileText,
    title: "Business Input",
    description: "A clear request and authorized information.",
  },
  {
    icon: BrainCircuit,
    title: "Intelligent Processing",
    description: "Relevant AI or workflow logic.",
  },
  {
    icon: Eye,
    title: "Human Oversight",
    description: "Review and approval where appropriate.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Output",
    description: "A validated response or approved action.",
  },
] as const;

const partnershipModels = [
  {
    icon: BriefcaseBusiness,
    variant: "business",
    label: "Direct collaboration",
    title: "Direct Business Clients",
    description:
      "Work together to clarify an operational challenge, connect relevant systems and agree on deliverables and ownership.",
    benefit: "Clear scope and accountable delivery",
    action: "Discuss a business challenge",
  },
  {
    icon: Rocket,
    variant: "product",
    label: "Product development",
    title: "Startups & Product Teams",
    description:
      "Explore a product opportunity through discovery, focused prototypes and a practical next-stage plan.",
    benefit: "A grounded path to product validation",
    action: "Explore a product idea",
  },
  {
    icon: Users,
    variant: "partner",
    label: "Partner delivery",
    title: "Agencies & Technology Partners",
    description:
      "Add scoped development, AI integration or technical collaboration to an existing client engagement.",
    benefit: "Flexible, well-defined collaboration",
    action: "Discuss a partnership",
  },
] as const;

export function AboutPage() {
  return (
    <>
      <Header activePage="about" />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>ABOUT BAIZRON TECHNOLOGY</span>
              <h1>
                Engineering Intelligence. <span>Transforming Businesses.</span>
              </h1>
              <p>
                We bring together AI engineering, intelligent automation, modern
                software development and creative digital expertise to help
                businesses build smarter, operate efficiently and grow
                sustainably.
              </p>
              <div className={styles.locationLine}>
                Built for businesses worldwide.
              </div>
              <div className={styles.heroActions}>
                <Link className={styles.buttonGold} href="/contact">
                  Discuss Your AI Project{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
                <Link className={styles.buttonNavy} href="#expertise">
                  Explore Our Expertise
                </Link>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <AboutIntelligenceArchitecture />
            </div>
          </div>
        </section>

        <section className={styles.introduction}>
          <div className={styles.container}>
            <div className={styles.introductionCopy}>
              <span className={styles.eyebrowRoyal}>WHO WE ARE</span>
              <h2>
                Human Expertise. <span>Intelligent Innovation.</span>
              </h2>
              <p>
                Baizron Technology brings together experienced software
                engineers, creative professionals and digital marketing
                specialists with a shared vision of helping businesses grow
                through intelligent technology.
              </p>
              <p>
                Our expertise spans software engineering, artificial
                intelligence, business automation, design, branding and digital
                marketing. By combining technical excellence with creative
                thinking, we develop practical solutions that address real
                business challenges.
              </p>
              <p>
                We believe technology should simplify operations, strengthen
                businesses and create lasting value.
              </p>
              <div className={styles.locationText}>
                Serving businesses across India and internationally.
              </div>
            </div>
            <div className={styles.experienceContent}>
              <div className={styles.experienceHeading}>
                <h3>Our Collective Expertise</h3>
              </div>
              <div className={styles.experienceGrid}>
                {collectiveExpertise.map(
                  ({ icon: Icon, title, experience, description }) => (
                    <article className={styles.experienceCard} key={title}>
                      <span
                        className={styles.experienceIcon}
                        aria-hidden="true"
                      >
                        <Icon size={20} strokeWidth={1.8} />
                      </span>
                      <div className={styles.experienceCopy}>
                        <div className={styles.experienceCardHeading}>
                          <h4>{title}</h4>
                          <strong className={styles.experienceValue}>
                            {experience}
                          </strong>
                        </div>
                        <p>{description}</p>
                      </div>
                    </article>
                  ),
                )}
              </div>
              <p className={styles.experienceNote}>
                Experience figures reflect individual professional expertise.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.philosophy}>
          <div className={styles.container}>
            <span className={styles.eyebrow}>OUR BRAND PHILOSOPHY</span>
            <h2>Innovate. Build. Transform.</h2>
            <ol className={styles.pillarGrid}>
              {philosophyStages.map(
                ({ icon: Icon, title, description }, index) => (
                  <li className={styles.pillar} key={title}>
                    <span className={styles.pillarNumber}>0{index + 1}</span>
                    <span className={styles.pillarIcon}>
                      <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ),
              )}
            </ol>
            <div className={styles.valuesStrip}>
              <div>
                <span>MISSION</span>
                <strong>
                  Make useful technology practical in everyday work.
                </strong>
              </div>
              <div>
                <span>VISION</span>
                <strong>
                  Help businesses navigate change with confidence.
                </strong>
              </div>
              <div>
                <span>CORE PRINCIPLES</span>
                <strong>
                  Clarity. Human judgement. Progress through iteration.
                </strong>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.expertise} id="expertise">
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrowRoyal}>
                  OUR TECHNOLOGY EXPERTISE
                </span>
                <h2>Connected capabilities. One business-first approach.</h2>
                <p className={styles.expertiseIntro}>
                  Bring the right disciplines together around the outcome your
                  business needs.
                </p>
              </div>
              <Link href="/services">
                Explore Our Services <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className={styles.expertiseGrid}>
              {expertiseCards.map(
                ({ icon: Icon, title, description, outcome }, index) => (
                  <article key={title}>
                    <span className={styles.capabilityNumber}>
                      0{index + 1}
                    </span>
                    <span className={styles.capabilityIcon}>
                      <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className={styles.capabilityOutcome}>
                      <span>BUSINESS OUTCOME</span>
                      <strong>{outcome}</strong>
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section className={styles.darkSection}>
          <div className={styles.container}>
            <div className={styles.darkGrid}>
              <article>
                <span className={styles.eyebrowGold}>
                  OUR ENGINEERING PHILOSOPHY
                </span>
                <span className={styles.darkIcon}>
                  <Layers3 aria-hidden="true" size={23} strokeWidth={1.6} />
                </span>
                <h2>Engineering that stays useful in practice.</h2>
                <p>
                  We balance usability, maintainability and performance with
                  clear scope and careful integration into existing systems.
                </p>
                <ul>
                  {[
                    "Secure system connections",
                    "Accessible, maintainable foundations",
                    "Performance-conscious implementation",
                    "Clear scope and ownership",
                  ].map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={14} /> {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className={styles.responsibleCard}>
                <span className={styles.eyebrowGold}>
                  RESPONSIBLE AI APPROACH
                </span>
                <span className={styles.darkIcon}>
                  <ShieldCheck aria-hidden="true" size={23} strokeWidth={1.6} />
                </span>
                <h2>Responsible AI. People remain in control.</h2>
                <p>
                  AI-supported workflows should be transparent about their
                  boundaries, use appropriate data access and keep people
                  involved in decisions that need review.
                </p>
                <ul>
                  {[
                    "Least-privilege data access",
                    "Human review for consequential actions",
                    "Knowledge-grounded information",
                    "Fallbacks and ongoing checks",
                  ].map((item) => (
                    <li key={item}>
                      <ShieldCheck aria-hidden="true" size={14} /> {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <div className={styles.workflow}>
              <div className={styles.workflowHeader}>
                <span>GOVERNED AI WORKFLOW</span>
                <p>Designed for clarity, review and accountable outcomes.</p>
              </div>
              <ol className={styles.workflowTrack}>
                {workflowSteps.map(
                  ({ icon: Icon, title, description }, index) => (
                    <li className={styles.workflowStep} key={title}>
                      <span className={styles.workflowNumber}>
                        0{index + 1}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className={styles.workflowIcon}
                        size={21}
                        strokeWidth={1.7}
                      />
                      <strong>{title}</strong>
                      <span className={styles.workflowDescription}>
                        {description}
                      </span>
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.partnerships}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.eyebrowRoyal}>
                  BUILT FOR COLLABORATION
                </span>
                <h2>Your Technology Partner. Not Just a Service Provider.</h2>
              </div>
            </div>
            <div className={styles.partnershipGrid}>
              {partnershipModels.map(
                ({
                  icon: Icon,
                  variant,
                  label,
                  title,
                  description,
                  benefit,
                  action,
                }) => (
                  <article
                    className="siteCard"
                    data-model={variant}
                    key={variant}
                  >
                    <span className={styles.partnershipLabel}>{label}</span>
                    <span className={styles.partnershipIcon}>
                      <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className={styles.partnershipBenefit}>
                      <span>COLLABORATION FOCUS</span>
                      <strong>{benefit}</strong>
                    </div>
                    <Link href="/contact">
                      {action} <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                ),
              )}
            </div>
            <div className={styles.commitments}>
              <span>
                <Check aria-hidden="true" size={14} /> Clear scope
              </span>
              <span>
                <Check aria-hidden="true" size={14} /> Written communication
              </span>
              <span>
                <Check aria-hidden="true" size={14} /> Defined project ownership
              </span>
              <span>
                <Check aria-hidden="true" size={14} /> Ongoing support options
              </span>
            </div>
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.container}>
            <div>
              <span className={styles.eyebrowGold}>
                START WITH A CLEAR NEXT STEP
              </span>
              <h2>Build your next technology step with confidence.</h2>
              <p>
                Share the process, product or growth challenge you want to
                address. We&apos;ll discuss fit, constraints and a practical
                path forward.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link className={styles.buttonGold} href="/contact">
                Discuss a Business Challenge
              </Link>
              <Link className={styles.buttonNavy} href="/contact">
                Request an AI Workflow Assessment
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
