import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Check,
  Code2,
  Globe2,
  Layers3,
  Palette,
  Search,
  ShoppingCart,
  Wrench,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { isLocalPreview } from "@/config/site";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import { Footer } from "../layout/site-footer";
import { Header } from "../layout/site-header";
import { ServicesCategoryNav } from "./services-category-nav";
import shellStyles from "../layout/site-shell.module.css";
import { ServicesEcosystem } from "./services-ecosystem";
import styles from "./services-page.module.css";

type ServiceCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  capabilities: string[];
  benefit: string;
  pilot?: boolean;
  detailHref?: string;
};

const aiCards: ServiceCard[] = [
  {
    icon: Workflow,
    title: "AI Integration & API Development",
    description:
      "Connect language models and third-party AI capabilities to the applications and data your team already uses.",
    capabilities: [
      "Existing app integration",
      "LLM and API integration",
      "Structured workflows",
      "Secure system connections",
    ],
    benefit: "Connected, practical AI capabilities",
    detailHref: "/services/ai-integration",
  },
  {
    icon: Bot,
    title: "AI Chatbot Development",
    description:
      "Deliver intelligent customer interactions with knowledge-based support, guidance, lead qualification and seamless human handoff.",
    capabilities: [
      "Customer support assistants",
      "Website chat experiences",
      "Knowledge-based responses",
      "CRM and business system handoff",
    ],
    benefit: "Smarter, consistently available conversations",
  },
  {
    icon: Layers3,
    title: "AI Business Automation",
    description:
      "Simplify repetitive tasks and streamline everyday business operations by connecting approved tools with human oversight.",
    capabilities: [
      "Workflow automation",
      "AI document and data handling",
      "Tool-to-tool integrations",
      "Human review checkpoints",
    ],
    benefit: "More efficient everyday operations",
    detailHref: "/services/ai-business-automation",
  },
  {
    icon: Bot,
    title: "AI Agent Development",
    description:
      "Explore intelligent agents that coordinate tasks and assist your teams through controlled, clearly scoped business workflows.",
    capabilities: [
      "Workflow discovery",
      "Agent feasibility",
      "Human oversight",
      "Pilot architecture",
    ],
    benefit: "Explore responsible agent use before production",
    pilot: true,
  },
  {
    icon: Code2,
    title: "Custom AI SaaS & MVP Development",
    description:
      "Validate an AI product idea through focused prototypes and custom application development.",
    capabilities: [
      "AI product discovery",
      "Focused prototypes",
      "SaaS application foundations",
      "Scoped MVP planning",
    ],
    benefit: "A practical path from idea to validation",
    pilot: true,
  },
  {
    icon: Layers3,
    title: "RAG & AI Knowledge Base",
    description:
      "Connect AI assistants with relevant business documents and knowledge for more grounded information access.",
    capabilities: [
      "Business document retrieval",
      "Knowledge-base integration",
      "Relevant source access",
      "Human-reviewed responses",
    ],
    benefit: "More useful access to business knowledge",
    pilot: true,
  },
];

const webCards: ServiceCard[] = [
  {
    icon: Globe2,
    title: "Custom Website Development",
    description:
      "Responsive, maintainable business websites with clear content structures and practical conversion paths.",
    capabilities: [
      "Business and corporate websites",
      "Responsive layouts",
      "SEO-ready architecture",
      "Performance and accessibility",
    ],
    benefit: "A credible digital foundation",
    detailHref: "/services/custom-website-development",
  },
  {
    icon: Code2,
    title: "Web Application Development",
    description:
      "Custom portals and dashboards designed around real users, operational workflows and scalable foundations.",
    capabilities: [
      "Custom business applications",
      "Dashboards and portals",
      "API integrations",
      "Scalable architecture",
    ],
    benefit: "Purpose-built tools for your team",
    detailHref: "/services/web-application-development",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description:
      "Structured online store experiences that support product discovery, checkout and ongoing merchandising.",
    capabilities: [
      "Online stores",
      "Product catalogues",
      "Payment integrations",
      "Performance optimization",
    ],
    benefit: "A focused buying experience",
  },
];

const seoCards: ServiceCard[] = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    description:
      "Technical and content-focused SEO work built around useful, well-structured website experiences.",
    capabilities: [
      "Technical SEO",
      "On-page optimization",
      "Local search",
      "Crawlability and structured data",
      "Performance hygiene",
      "Keyword and competitor analysis",
      "Search reporting",
    ],
    benefit: "Better search readiness",
    detailHref: "/services/seo-services",
  },
  {
    icon: Search,
    title: "AI Search Optimization (AEO & GEO)",
    description:
      "Discovery-stage optimization for answer engines and generative search experiences.",
    capabilities: [
      "Answer-oriented content",
      "Entity and schema clarity",
      "Source quality",
      "Visibility measurement",
    ],
    benefit: "Prepare content for changing search behavior",
  },
  {
    icon: Globe2,
    title: "Digital Marketing",
    description:
      "Integrated campaigns and practical growth support across paid, organic and conversion-focused channels.",
    capabilities: [
      "Campaign planning",
      "Content marketing",
      "Analytics",
      "Conversion optimization",
    ],
    benefit: "A more consistent acquisition approach",
    detailHref: "/services/digital-marketing",
  },
];

const searchPlatforms = [
  "Google Search",
  "AI Search",
  "ChatGPT Search",
  "Perplexity",
  "Bing & Copilot",
];

const technologyCapabilities = [
  {
    icon: Workflow,
    title: "AI integrations & workflows",
    description:
      "Connect AI capabilities with existing applications, business knowledge and human-reviewed workflows.",
  },
  {
    icon: Code2,
    title: "Web, applications & commerce",
    description:
      "Build responsive websites, custom applications, portals and e-commerce experiences.",
  },
  {
    icon: Search,
    title: "Search & digital growth",
    description:
      "Support technical SEO, local search, content and digital marketing.",
  },
  {
    icon: Palette,
    title: "Design & brand systems",
    description:
      "Shape user journeys, interfaces, visual identity and business creative.",
  },
] satisfies {
  icon: LucideIcon;
  title: string;
  description: string;
}[];

const deliveryStages = [
  {
    number: "01",
    title: "Understand the requirement",
    description:
      "Clarify the business need, users, current systems and desired outcome.",
  },
  {
    number: "02",
    title: "Agree on scope",
    description:
      "Define deliverables, ownership, timeline and a suitable implementation approach.",
  },
  {
    number: "03",
    title: "Build and review",
    description:
      "Deliver against the agreed scope and review the work with your team.",
  },
  {
    number: "04",
    title: "Support what comes next",
    description:
      "Discuss maintenance and ongoing improvements around your operational needs.",
  },
] as const;

const engagementOptions = [
  {
    icon: BriefcaseBusiness,
    title: "Scoped project delivery",
    description:
      "Set clear deliverables, ownership, timelines and implementation approach before work begins.",
  },
  {
    icon: Search,
    title: "Discovery & assessment",
    description:
      "Assess AI readiness, workflow fit and technical feasibility before defining a pilot or next step.",
  },
  {
    icon: Code2,
    title: "Technology partnerships",
    description:
      "Agency partnerships, white-label AI or web development and outsourced development are available for discovery and scoping.",
  },
  {
    icon: Wrench,
    title: "Maintenance & support",
    description:
      "Website updates, technical maintenance, monitoring, performance checks and issue resolution can be scoped after launch. AI workflow support—including integration monitoring, prompt and workflow review and issue investigation—is discovery-stage with human oversight.",
  },
] satisfies {
  icon: LucideIcon;
  title: string;
  description: string;
}[];

const reasonsToChoose = [
  {
    icon: Code2,
    title: "Practical engineering",
    description:
      "Start with the business requirement and choose a proportionate technical approach.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Clear communication",
    description:
      "Align on scope, deliverables, ownership and timelines before implementation.",
  },
  {
    icon: Workflow,
    title: "Responsible AI",
    description:
      "Shape AI workflows with defined boundaries, relevant data and human review where needed.",
  },
  {
    icon: Wrench,
    title: "Ongoing support",
    description:
      "Plan website maintenance and discuss approved support around operational needs.",
  },
] satisfies {
  icon: LucideIcon;
  title: string;
  description: string;
}[];

const designCards: ServiceCard[] = [
  {
    icon: Layers3,
    title: "UI/UX Design",
    description:
      "User-focused interface design that makes complex products and business journeys easier to understand.",
    capabilities: [
      "User journeys",
      "Wireframes and prototypes",
      "Interface systems",
      "Usability improvements",
    ],
    benefit: "Clearer digital experiences",
    detailHref: "/services/ui-ux-design",
  },
  {
    icon: Palette,
    title: "Graphic Design & Branding",
    description:
      "Consistent visual identity and creative assets for digital products, campaigns and business communications.",
    capabilities: [
      "Logo and brand identity",
      "Corporate design",
      "Marketing assets",
      "Digital creative systems",
    ],
    benefit: "A consistent brand presence",
    detailHref: "/services/graphic-design-branding",
  },
];

function ServiceGrid({ cards }: { cards: ServiceCard[] }) {
  return (
    <div className={styles.cardGrid}>
      {cards.map(
        ({
          icon: Icon,
          title,
          description,
          capabilities,
          benefit,
          pilot,
          detailHref,
        }) => (
          <article className={`siteCard ${styles.serviceCard}`} key={title}>
            <div className={styles.cardTop}>
              <span className={styles.cardIcon}>
                <Icon aria-hidden="true" size={21} />
              </span>
              {pilot && (
                <span className={styles.pilotBadge}>Discovery / pilot</span>
              )}
            </div>
            <h3>{title}</h3>
            <p className={styles.cardDescription}>{description}</p>
            <ul>
              {capabilities.map((capability) => (
                <li key={capability}>
                  <Check aria-hidden="true" size={15} /> {capability}
                </li>
              ))}
            </ul>
            <div className={styles.benefit}>
              <span>Business benefit</span>
              <strong>{benefit}</strong>
            </div>
            {detailHref && (
              <Link href={detailHref}>
                View service details{" "}
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            )}
            <Link href="/contact">
              Discuss this service <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </article>
        ),
      )}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}

export function ServicesPage() {
  return (
    <>
      <a className={shellStyles.skipLink} href="#main-content">
        Skip to content
      </a>
      <Header activePage="services" />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                AI-First Technology Services
              </span>
              <h1>
                AI-Powered Technology Services.{" "}
                <strong>Built Around Your Business.</strong>
              </h1>
              <p>
                From intelligent automation and scalable web applications to
                search visibility and creative digital experiences, we help
                businesses build, grow and operate smarter.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/contact">
                  Discuss Your Project{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
                <Link className={styles.secondaryButton} href="#ai-engineering">
                  Explore Our Services
                </Link>
              </div>
            </div>
            <ServicesEcosystem />
          </div>
        </section>

        <ServicesCategoryNav />

        <section className={styles.section} id="services-introduction">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Services introduction"
              title="Technology shaped around your requirements."
              copy="Baizron Technology works with businesses across Delhi NCR and internationally to scope AI, software, search and design services around real operational needs."
            />
            <Link className={styles.secondaryButton} href="/about">
              Learn about our approach
            </Link>
          </div>
        </section>

        <section className={styles.section} id="ai-engineering">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Our core services · 01"
              title="AI & Intelligent Automation"
              copy="Connect existing systems, make business knowledge easier to use and automate repetitive workflows with AI capabilities shaped around operational needs and human oversight. A scoped workflow can route enquiries, organize documents or prepare reports for review before action."
            />
            <ServiceGrid cards={aiCards} />
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionIvory}`}
          id="web-development"
        >
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Our core services · 02"
              title="Web & Software Development"
              copy="Build responsive websites and practical applications with maintainable architecture and clear user journeys."
            />
            <ServiceGrid cards={webCards} />
          </div>
        </section>

        <section className={styles.section} id="seo-marketing">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Our core services · 03"
              title="SEO & Digital Marketing"
              copy="Improve technical SEO, local search and content readiness for traditional search and AI-powered experiences—including AEO and GEO—without unsupported ranking or performance commitments."
            />
            <ServiceGrid cards={seoCards} />
            <Link className={styles.secondaryButton} href="/blog">
              Explore technology insights
            </Link>
            <ul
              className={styles.searchPlatforms}
              aria-label="Search platforms"
            >
              {searchPlatforms.map((platform) => (
                <li key={platform}>{platform}</li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionIvory}`}
          id="design-branding"
        >
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Our core services · 04"
              title="Design & Branding"
              copy="Connect user needs and brand identity through practical interface and creative design."
            />
            <ServiceGrid cards={designCards} />
          </div>
        </section>

        <section className={styles.section} id="technology-ecosystem">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Technology ecosystem"
              title="Capabilities that work together."
              copy="A compact view of the services and capabilities available to shape a solution—without prescribing a stack before requirements are understood."
            />
            <div className={styles.capabilityGrid}>
              {technologyCapabilities.map(
                ({ icon: Icon, title, description }) => (
                  <article
                    className={`siteCard ${styles.capabilityCard}`}
                    key={title}
                  >
                    <span className={styles.capabilityIcon}>
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionIvory}`}
          id="delivery-process"
        >
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Our delivery process"
              title="Clear steps from requirements to delivery."
              copy="Every engagement is scoped around your goals, systems and preferred way of working."
            />
            <ol className={styles.processGrid}>
              {deliveryStages.map(({ number, title, description }) => (
                <li className={`siteCard ${styles.processCard}`} key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} id="maintenance-support">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Flexible engagement models"
              title="Your Technology Partner. Not Just a Service Provider."
              copy="Choose a scoped project, begin with discovery, explore a delivery partnership or plan support around your needs."
            />
            <div className={styles.engagementGrid}>
              {engagementOptions.map(({ icon: Icon, title, description }) => (
                <article
                  className={`siteCard ${styles.engagementCard}`}
                  key={title}
                >
                  <span className={styles.capabilityIcon}>
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.sectionIvory}`}
          id="why-baizron"
        >
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Why choose Baizron"
              title="A thoughtful partner for technology decisions."
              copy="Get practical guidance, clear project conversations and a responsible approach to building and supporting digital systems."
            />
            <div className={styles.reasonGrid}>
              {reasonsToChoose.map(({ icon: Icon, title, description }) => (
                <article
                  className={`siteCard ${styles.reasonCard}`}
                  key={title}
                >
                  <span className={styles.capabilityIcon}>
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="services-faq">
          <div className={styles.container}>
            <SectionHeading
              eyebrow="Service-specific FAQs"
              title="Plan your project with clear expectations."
              copy="Straightforward answers about scope, delivery and ongoing support."
            />
            <div className={styles.faqGrid}>
              {[
                [
                  "How is project pricing determined?",
                  "Pricing depends on requirements, scope, integrations and delivery needs. The project scope and estimate are discussed before implementation.",
                ],
                [
                  "How long does a project take?",
                  "Timelines depend on the agreed scope, integrations and review needs. They are discussed as part of project planning.",
                ],
                [
                  "Who owns the project deliverables?",
                  "Ownership, deliverables, access and relevant third-party terms are clarified during project scoping.",
                ],
                [
                  "Can you maintain our website or AI workflow?",
                  "Website maintenance can be scoped after launch. AI maintenance and support are discovery-stage offerings.",
                ],
                [
                  "Can AI be integrated with our existing systems?",
                  "Integration feasibility is assessed against your applications, APIs, data sources, security requirements and operational process.",
                ],
                [
                  "Are AI agents available for production?",
                  "AI Agent Development is currently a discovery or pilot offering unless a specific production scope is approved.",
                ],
                [
                  "Do you guarantee search rankings?",
                  "No. SEO focuses on technical quality and useful content; rankings also depend on competition and other factors outside a provider's control.",
                ],
              ].map(([question, answer]) => (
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
              <span>Ready to discuss a project?</span>
              <h2>
                Tell us what your business needs to build, improve or automate.
              </h2>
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
