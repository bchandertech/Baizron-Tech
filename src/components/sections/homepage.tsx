import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  ChevronDown,
  Code2,
  Layers3,
  MapPin,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  getConfirmedValue,
  getServiceReadinessLabel,
  isLocalPreview,
  siteConfig,
  siteIdentity,
  type ServiceCategoryId,
  type ServiceReadiness,
} from "@/config/site";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { HeroBackground } from "@/components/sections/hero-background";
import { AboutAIEngineeringLab } from "@/components/sections/about-ai-engineering-lab";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import styles from "./homepage.module.css";

const serviceCategories = getConfirmedValue(siteConfig.confirmedServices) ?? [];
const serviceIcons = {
  "ai-engineering": Bot,
  "web-software": Code2,
  "search-optimization": Search,
  "digital-marketing": Sparkles,
  "design-branding": Palette,
  "consulting-partnerships": BrainCircuit,
} satisfies Record<ServiceCategoryId, LucideIcon>;
const serviceActions = {
  "ai-engineering": {
    href: "/services#ai-engineering",
    label: "Explore AI solutions",
  },
  "web-software": {
    href: "/services#web-development",
    label: "Explore development services",
  },
  "search-optimization": {
    href: "/services#seo-marketing",
    label: "Explore search services",
  },
  "digital-marketing": {
    href: "/services#seo-marketing",
    label: "Discuss growth services",
  },
  "design-branding": {
    href: "/services#design-branding",
    label: "Discuss design services",
  },
  "consulting-partnerships": {
    href: "#hero-enquiry",
    label: "Discuss an assessment",
  },
} satisfies Record<ServiceCategoryId, { href: string; label: string }>;

function getCategoryReadinessLabel(
  category: (typeof serviceCategories)[number],
): string {
  const [firstService] = category.services;
  if (
    !firstService ||
    !category.services.every(
      (service) => service.readiness === firstService.readiness,
    )
  ) {
    return "MIXED SERVICE READINESS";
  }
  return getServiceReadinessLabel(firstService.readiness);
}

function isPublicServiceReadiness(readiness: ServiceReadiness): boolean {
  return readiness === "approved-ready" || readiness === "approved-discovery";
}

const serviceCards = serviceCategories.map((category) => ({
  ...category,
  summary:
    category.id === "ai-engineering"
      ? "AI integration, AI Agents and AI Automation support practical business workflows."
      : category.id === "search-optimization"
        ? "SEO, AEO and GEO support useful content and discoverability across traditional and AI-powered search."
        : category.summary,
  bullets: category.services
    .filter((service) => isPublicServiceReadiness(service.readiness))
    .slice(0, 4)
    .map((service) => ({
      name: service.name,
      readiness: getServiceReadinessLabel(service.readiness),
    })),
  icon: serviceIcons[category.id],
  readiness: getCategoryReadinessLabel(category),
  ...serviceActions[category.id],
}));

const approachCards = [
  {
    title: "Business-First AI Strategy",
    description:
      "Start with operational needs and business goals before choosing a model, workflow, or stack.",
    icon: Sparkles,
  },
  {
    title: "Custom Technology Solutions",
    description:
      "Build integrations and applications around the tools and systems you already use.",
    icon: Code2,
  },
  {
    title: "Responsible AI & Data Protection",
    description:
      "Use clear data boundaries, privacy-conscious integrations, and human oversight.",
    icon: ShieldCheck,
  },
  {
    title: "Scalable Development Architecture",
    description:
      "Create modular foundations that can support new workflows and future capabilities.",
    icon: Layers3,
  },
  {
    title: "Transparent Project Scope",
    description:
      "Define milestones and deliverables with clear, plain-spoken communication.",
    icon: Check,
  },
  {
    title: "Long-Term Support",
    description: "Plan maintenance and iterative improvements after launch.",
    icon: ArrowUpRight,
  },
] satisfies {
  title: string;
  description: string;
  icon: LucideIcon;
}[];

const processSteps = [
  {
    title: "Discover & Assess",
    description: "Understand goals, existing systems, and project needs.",
    icon: Search,
  },
  {
    title: "Strategy & Planning",
    description: "Define the solution, scope, technology, and objectives.",
    icon: Layers3,
  },
  {
    title: "Design & Prototype",
    description: "Create experiences and validate the proposed workflow.",
    icon: Palette,
  },
  {
    title: "Develop & Integrate",
    description: "Build, integrate, test, and review the solution.",
    icon: Code2,
  },
  {
    title: "Launch & Optimize",
    description: "Deploy, support, monitor, and improve the system.",
    icon: ArrowUpRight,
  },
] satisfies {
  title: string;
  description: string;
  icon: LucideIcon;
}[];

const questions = [
  {
    question: "What AI services does Baizron Technology offer?",
    answer:
      "Services include AI integration, chatbot development, business automation, AI-powered applications, search optimization, and ongoing support.",
  },
  {
    question: "Can you integrate AI into my existing website or software?",
    answer:
      "AI APIs, assistants, smart search, and workflow automation can be integrated with existing websites and software where the systems support it.",
  },
  {
    question: "How can AI automation help my business?",
    answer:
      "Automation can reduce repetitive work such as routing enquiries, organizing information, drafting responses, and syncing approved updates between tools.",
  },
  {
    question: "What is the difference between AI chatbots and AI agents?",
    answer:
      "Chatbots focus on conversation and support handoff. Agents can use approved tools and workflows under defined permissions and human oversight.",
  },
  {
    question: "How much does an AI integration or automation project cost?",
    answer:
      "Cost depends on scope, integrations, data complexity, and ongoing usage. A clear estimate follows a review of your requirements.",
  },
  {
    question: "How do you handle data privacy and AI security?",
    answer:
      "Projects should use least-privilege access, protect credentials, and apply appropriate privacy settings and human approval controls.",
  },
  {
    question: "What is the difference between SEO, GEO, and AEO?",
    answer:
      "SEO supports discovery in traditional search, GEO focuses on visibility in generative search experiences, and AEO structures information for direct answers.",
  },
  {
    question: "Do you provide ongoing AI maintenance and support?",
    answer:
      "Maintenance and support can be scoped to cover reliability, integrations, quality checks, and planned improvements.",
  },
  {
    question: "Who owns the developed software and project assets?",
    answer:
      "Ownership and licensing are defined in the project agreement before development begins.",
  },
  {
    question: "What web and app development services are available?",
    answer:
      "Services can include responsive websites, custom web applications, e-commerce development, API integrations and ongoing website maintenance.",
  },
  {
    question: "How can SEO and digital marketing support a business?",
    answer:
      "Technical SEO, useful content, local search and digital marketing can improve discovery, relevance and conversion paths. Results depend on competition and other external factors.",
  },
  {
    question: "Can you help with UI/UX design and branding?",
    answer:
      "Services can include user journeys, wireframes, interface design, logo design, brand identity and consistent digital creative assets.",
  },
] as const;

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div
      className={`${styles.sectionHeading} ${light ? styles.lightHeading : ""}`}
    >
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function HomepageSections() {
  const publicDemos = siteConfig.demoList.value;

  return (
    <>
      <section className={styles.about} id="about">
        <div className={styles.container}>
          <div className={styles.aboutImage}>
            <AboutAIEngineeringLab />
          </div>
          <div className={styles.aboutCopy}>
            <span className={styles.eyebrow}>ABOUT BAIZRON TECHNOLOGY</span>
            <h2>
              <span>Human Expertise.</span>
              <span>AI-Powered Innovation.</span>
            </h2>
            <p>
              Baizron Technology is an AI-driven technology and digital
              transformation company that combines human expertise, modern
              engineering and intelligent automation to help businesses succeed
              in a rapidly evolving digital world.
            </p>
            <p>
              Our mission is to transform complex business challenges into
              simple, scalable and effective digital solutions. We focus on
              meaningful innovation, reliable execution and long-term business
              growth.
            </p>
            <p>
              We work with businesses across {siteIdentity.serviceCoverage}.
            </p>
            <ul className={styles.aboutHighlights}>
              <li>
                <span className={styles.aboutCheck}>
                  <Check aria-hidden="true" size={10} />
                </span>
                Business-first approach
              </li>
              <li>
                <span className={styles.aboutCheck}>
                  <Check aria-hidden="true" size={10} />
                </span>
                Human expertise, enhanced by AI
              </li>
              <li>
                <span className={styles.aboutCheck}>
                  <Check aria-hidden="true" size={10} />
                </span>
                Innovation focused on real business value
              </li>
            </ul>
            <a className={styles.buttonRoyal} href="/about">
              Discover Our Story <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className={styles.ecosystem} id="ecosystem">
        <div className={styles.container}>
          <SectionHeading
            description="Connect AI automation, web and app development, SEO and digital marketing, and design and branding around one business need."
            eyebrow="CONNECTED SERVICES ECOSYSTEM"
            title="One Technology Partner. Intelligent Solutions for Every Business Stage."
          />
          <div className={styles.serviceGrid}>
            {serviceCards.map(
              ({
                id,
                name,
                summary,
                bullets,
                icon: Icon,
                href,
                label,
                readiness,
              }) => (
                <article
                  className={styles.serviceCard}
                  id={id === "ai-engineering" ? "ai-engineering" : undefined}
                  key={name}
                >
                  <div className={styles.serviceIcon}>
                    <Icon aria-hidden="true" size={19} />
                  </div>
                  <span className={styles.cardBadge}>{readiness}</span>
                  <h3>{name}</h3>
                  <p>{summary}</p>
                  <ul>
                    {bullets.map((bullet) => (
                      <li key={bullet.name}>
                        <Check aria-hidden="true" size={15} />
                        <span>
                          {bullet.name}
                          <small>{bullet.readiness}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link href={href}>
                    {label} <ArrowRight aria-hidden="true" size={15} />
                  </Link>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className={styles.approach}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="OUR APPROACH"
            title="Built Around Your Business. Engineered for the AI Era."
          />
          <div className={styles.approachGrid}>
            {approachCards.map(({ title, description, icon: Icon }) => (
              <article className={styles.approachCard} key={title}>
                <Icon aria-hidden="true" size={18} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {publicDemos.length > 0 && (
        <section className={styles.work} id="work">
          <div className={styles.container}>
            <div className={styles.workHeading}>
              <SectionHeading
                eyebrow="VERIFIED PUBLIC DEMONSTRATIONS"
                title="Explore Baizron Technology Demonstrations."
              />
            </div>
            <div className={styles.projectGrid}>
              {publicDemos.map((project) => (
                <article className={styles.projectCard} key={project.title}>
                  <div className={styles.projectImage}>
                    <Image
                      alt={project.imageAlt}
                      className={styles.coverImage}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
                      src={project.image}
                    />
                  </div>
                  <div className={styles.projectBody}>
                    <span className={styles.conceptBadge}>Verified demo</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <a
                    className={styles.projectLink}
                    href={project.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Open demonstration{" "}
                    <ArrowRight aria-hidden="true" size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.process}>
        <div className={styles.container}>
          <SectionHeading
            eyebrow="OUR PROCESS"
            title="From Your First Idea to Intelligent Business Solutions."
          />
          <ol className={styles.processGrid}>
            {processSteps.map(({ title, description, icon: Icon }, index) => (
              <li className={styles.processCard} key={title}>
                <span className={styles.processNumber}>0{index + 1}</span>
                <Icon aria-hidden="true" size={19} />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <a className={styles.buttonNavy} href="#hero-enquiry">
            Start Your Project Discussion{" "}
            <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
      </section>

      <section className={styles.faq} id="faq">
        <div className={styles.container}>
          <div className={styles.faqIntro}>
            <span className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</span>
            <h2>Your Questions. Clear, Intelligent Answers.</h2>
            <p>
              Straightforward answers on how we scope, build, and support AI and
              digital systems.
            </p>
          </div>
          <div className={styles.faqList}>
            {questions.map(({ question, answer }, index) => (
              <details
                className={styles.faqItem}
                key={question}
                open={index === 0}
              >
                <summary>
                  {question}
                  <ChevronDown aria-hidden="true" size={17} />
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
            <span className={styles.eyebrow}>NEXT STEP</span>
            <h2>Ready to Build a Better Digital Business?</h2>
            <p>
              Let&apos;s explore the right mix of AI automation, web and app
              development, search and marketing, or brand and interface design.
            </p>
          </div>
          <div className={styles.finalActions}>
            <a className={styles.buttonGold} href="#hero-enquiry">
              Discuss Your Project
            </a>
            <Link className={styles.buttonDarkOutline} href="/services">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function HomePage() {
  return (
    <>
      <a className={shellStyles.skipLink} href="#main-content">
        Skip to content
      </a>
      <Header />
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <main id="main-content" tabIndex={-1}>
        <section className={styles.hero} id="top">
          <HeroBackground />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                AI ENGINEERING · AUTOMATION · DIGITAL GROWTH
              </span>
              <h1>
                AI-Powered Technology &amp; Digital Solutions
                {" "}
                <span>for Modern Businesses</span>
              </h1>
              <p>
                Combine AI automation, web and app development, SEO and digital
                marketing, and design and branding to improve how your business
                operates, connects with customers and grows.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.buttonGold} href="#hero-enquiry">
                  Discuss Your AI Project{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className={styles.buttonDarkOutline} href="#ecosystem">
                  Explore Our Services
                </a>
              </div>
              <ul className={styles.heroHighlights}>
                <li>
                  <BrainCircuit aria-hidden="true" size={16} /> AI Integration
                </li>
                <li>
                  <Workflow aria-hidden="true" size={16} /> Business Automation
                </li>
                <li>
                  <Code2 aria-hidden="true" size={16} /> Web &amp; App
                  Development
                </li>
                <li>
                  <Search aria-hidden="true" size={16} /> SEO &amp; Digital
                  Marketing
                </li>
                <li>
                  <Palette aria-hidden="true" size={16} /> Design &amp; Branding
                </li>
              </ul>
              <p className={styles.heroLocation}>
                <MapPin aria-hidden="true" size={15} />
                Serving {siteIdentity.serviceCoverage}.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </section>
        <HomepageSections />
      </main>
      <Footer />
    </>
  );
}
