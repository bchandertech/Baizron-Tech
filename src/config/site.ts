export type SiteValueStatus = "confirmed" | "pending";

export type SiteValue<T> = Readonly<{
  value: T;
  status: SiteValueStatus;
}>;

export type ServiceReadiness =
  "approved-ready" | "approved-discovery" | "planned" | "hidden";

export type ServiceDefinition = Readonly<{
  id: string;
  name: string;
  readiness: ServiceReadiness;
  description?: string;
}>;

export type ServiceCategory = Readonly<{
  id: string;
  name: string;
  summary: string;
  services: readonly ServiceDefinition[];
}>;

export type PublicDemo = Readonly<{
  title: string;
  summary: string;
  href: string;
  image: string;
  imageAlt: string;
}>;

const configuredEmailAddress =
  process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim().toLowerCase() ?? "";
const emailAddress =
  configuredEmailAddress === "" ||
  configuredEmailAddress === "contact@baizron.com"
    ? "contact@baizron.com"
    : "";
const isBusinessEmailVerified =
  process.env.NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED === "true" &&
  Boolean(emailAddress) &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);

const approvedDiscovery = "approved-discovery" satisfies ServiceReadiness;
const approvedReady = "approved-ready" satisfies ServiceReadiness;

export const siteIdentity = {
  name: "Baizron Technology",
  tagline: "Innovate. Build. Transform.",
  serviceCoverage: "India and Worldwide",
  timezone: "Asia/Kolkata",
  positioning:
    "An AI-focused technology and digital transformation company combining artificial intelligence, intelligent automation, modern web and software development, search optimization, digital marketing, UI/UX design, and creative branding.",
  professionalExperience: {
    softwareDevelopment: "8+ years",
    graphicDesignAndBranding: "14+ years",
    digitalMarketing: "5 years",
  },
} as const;

export const serviceCatalogue = [
  {
    id: "ai-engineering",
    name: "AI Engineering & Automation",
    summary:
      "AI integration, assistants, and workflow automation are the primary AI service focus.",
    services: [
      {
        id: "ai-integration-api-development",
        name: "AI Integration & API Development",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-chatbot-development",
        name: "AI Chatbot Development",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-business-automation",
        name: "AI Business Automation",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-agent-development",
        name: "AI Agent Development",
        readiness: approvedDiscovery,
      },
      {
        id: "custom-ai-saas-mvp",
        name: "Custom AI SaaS & MVP Development",
        readiness: approvedDiscovery,
      },
      {
        id: "rag-knowledge-base",
        name: "RAG & AI Knowledge Base",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-document-processing",
        name: "AI Document Processing",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-customer-support-crm",
        name: "AI Customer Support & CRM Automation",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-workflow-automation",
        name: "AI Workflow Automation",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-maintenance-support",
        name: "AI Maintenance & Support",
        readiness: approvedDiscovery,
      },
    ],
  },
  {
    id: "web-software",
    name: "Web & Software Development",
    summary:
      "Websites, applications, e-commerce, integrations, and ongoing development support.",
    services: [
      {
        id: "ai-powered-web-development",
        name: "AI-Powered Web Development",
        readiness: approvedReady,
      },
      {
        id: "custom-website-development",
        name: "Custom Website Development",
        readiness: approvedReady,
      },
      {
        id: "corporate-website-development",
        name: "Corporate Website Development",
        readiness: approvedReady,
      },
      {
        id: "web-application-development",
        name: "Web Application Development",
        readiness: approvedReady,
      },
      {
        id: "saas-application-development",
        name: "SaaS Application Development",
        readiness: approvedReady,
      },
      {
        id: "ecommerce-development",
        name: "E-commerce Development",
        readiness: approvedReady,
      },
      {
        id: "shopify-development",
        name: "Shopify Development",
        readiness: approvedReady,
      },
      {
        id: "wordpress-development",
        name: "WordPress Development",
        readiness: approvedReady,
      },
      {
        id: "api-development-integration",
        name: "API Development & Integration",
        readiness: approvedReady,
      },
      {
        id: "website-redesign",
        name: "Website Redesign",
        readiness: approvedReady,
      },
      {
        id: "responsive-web-development",
        name: "Responsive Web Development",
        readiness: approvedReady,
      },
      {
        id: "website-maintenance",
        name: "Website Maintenance & Support",
        readiness: approvedReady,
      },
    ],
  },
  {
    id: "search-optimization",
    name: "AI-Powered SEO & Search Optimization",
    summary:
      "Search optimization focused on technical quality, useful content, and measurable reporting—not guaranteed rankings.",
    services: [
      {
        id: "search-engine-optimization",
        name: "Search Engine Optimization",
        readiness: approvedReady,
      },
      {
        id: "technical-seo",
        name: "Technical SEO",
        readiness: approvedReady,
      },
      {
        id: "local-seo",
        name: "Local SEO",
        readiness: approvedReady,
      },
      {
        id: "on-page-seo",
        name: "On-Page SEO",
        readiness: approvedReady,
      },
      {
        id: "off-page-seo",
        name: "Off-Page SEO",
        readiness: approvedReady,
      },
      {
        id: "generative-engine-optimization",
        name: "Generative Engine Optimization (GEO)",
        readiness: approvedDiscovery,
      },
      {
        id: "answer-engine-optimization",
        name: "Answer Engine Optimization (AEO)",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-search-visibility-monitoring",
        name: "AI Search Visibility Monitoring",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-assisted-seo-audits",
        name: "AI-Assisted SEO Audits",
        readiness: approvedDiscovery,
      },
      {
        id: "keyword-research",
        name: "Keyword Research",
        readiness: approvedReady,
      },
      {
        id: "competitor-analysis",
        name: "Competitor Analysis",
        readiness: approvedReady,
      },
      {
        id: "backlink-analysis",
        name: "Backlink Analysis",
        readiness: approvedReady,
      },
      {
        id: "ai-assisted-seo-reporting",
        name: "AI-Assisted SEO Reporting",
        readiness: approvedDiscovery,
      },
      {
        id: "openseo-integration-workflows",
        name: "OpenSEO Integration & Workflows",
        readiness: approvedDiscovery,
        description:
          "Optional third-party research and reporting support; OpenSEO is not a Baizron software product.",
      },
    ],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing & Growth",
    summary:
      "Digital marketing services supporting sustainable discovery and customer acquisition.",
    services: [
      {
        id: "google-ads-ppc",
        name: "Google Ads & PPC",
        readiness: approvedReady,
      },
      { id: "meta-ads", name: "Meta Ads", readiness: approvedReady },
      {
        id: "social-media-marketing",
        name: "Social Media Marketing",
        readiness: approvedReady,
      },
      {
        id: "social-media-optimization",
        name: "Social Media Optimization",
        readiness: approvedReady,
      },
      {
        id: "content-marketing",
        name: "Content Marketing",
        readiness: approvedReady,
      },
      {
        id: "email-marketing",
        name: "Email Marketing",
        readiness: approvedReady,
      },
      {
        id: "marketing-automation",
        name: "Marketing Automation",
        readiness: approvedReady,
      },
      {
        id: "conversion-rate-optimization",
        name: "Conversion Rate Optimization",
        readiness: approvedReady,
      },
      {
        id: "ai-assisted-campaign-management",
        name: "AI-Assisted Campaign Management",
        readiness: approvedDiscovery,
      },
      {
        id: "marketing-analytics-reporting",
        name: "Marketing Analytics & Reporting",
        readiness: approvedReady,
      },
    ],
  },
  {
    id: "design-branding",
    name: "Design & Branding",
    summary:
      "User-focused design and creative branding for digital products and business communications.",
    services: [
      { id: "ui-ux-design", name: "UI/UX Design", readiness: approvedReady },
      {
        id: "graphic-design",
        name: "Graphic Design",
        readiness: approvedReady,
      },
      { id: "logo-design", name: "Logo Design", readiness: approvedReady },
      {
        id: "brand-identity",
        name: "Brand Identity",
        readiness: approvedReady,
      },
      {
        id: "corporate-branding",
        name: "Corporate Branding",
        readiness: approvedReady,
      },
      {
        id: "website-application-design",
        name: "Website & Application Design",
        readiness: approvedReady,
      },
      {
        id: "social-media-creative-design",
        name: "Social Media Creative Design",
        readiness: approvedReady,
      },
      {
        id: "ai-assisted-creative-design",
        name: "AI-Assisted Creative Design",
        readiness: approvedDiscovery,
      },
      {
        id: "marketing-collateral-design",
        name: "Marketing Collateral Design",
        readiness: approvedReady,
      },
    ],
  },
  {
    id: "consulting-partnerships",
    name: "Technology Consulting & Partnerships",
    summary:
      "Discovery, assessments, and delivery partnerships scoped to each engagement.",
    services: [
      {
        id: "ai-readiness-assessment",
        name: "AI Readiness Assessment",
        readiness: approvedDiscovery,
      },
      {
        id: "ai-workflow-assessment",
        name: "AI Workflow Assessment",
        readiness: approvedDiscovery,
      },
      {
        id: "digital-transformation-consulting",
        name: "Digital Transformation Consulting",
        readiness: approvedDiscovery,
      },
      {
        id: "white-label-ai-development",
        name: "White-Label AI Development",
        readiness: approvedDiscovery,
      },
      {
        id: "white-label-web-development",
        name: "White-Label Web Development",
        readiness: approvedDiscovery,
      },
      {
        id: "agency-technology-partnerships",
        name: "Agency Technology Partnerships",
        readiness: approvedDiscovery,
      },
      {
        id: "outsourced-development",
        name: "Outsourced Development",
        readiness: approvedDiscovery,
      },
    ],
  },
] as const satisfies readonly ServiceCategory[];

export type ServiceCategoryId = (typeof serviceCatalogue)[number]["id"];

const retentionPolicy = {
  periodDays: 180,
  calculationBasis: "last relevant enquiry activity or closure",
  automaticDeletionImplemented: false,
  exceptions: [
    "active client engagements",
    "contractual records",
    "legally required records",
    "ongoing disputes",
  ],
} as const;

const abusePreventionRetention = {
  maxSubmissions: 5,
  rateLimitWindowSeconds: 15 * 60,
  idempotencyWindowSeconds: 24 * 60 * 60,
} as const;

const workingHours = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opensAt: "10:00",
  closesAt: "18:00",
  closedDays: ["Sunday"],
  timezone: "Asia/Kolkata",
  display: "Monday – Saturday, 10:00 AM – 6:00 PM IST",
} as const;

const replyTarget = {
  target: "Within 1 business day.",
  publicMessage:
    "We aim to respond to project enquiries within one business day.",
  guaranteed: false,
} as const;

const publicDemos: readonly PublicDemo[] = [];

export const plannedDemoRoadmap = [
  "AI Website Chatbot",
  "AI Lead Qualification Assistant",
  "AI CRM Workflow Automation",
  "AI SEO Audit Dashboard",
  "AI Document Processing",
  "RAG Knowledge Assistant",
  "AI Business Agent",
  "AI-Powered SaaS Application",
  "AI Search Visibility Dashboard",
  "Intelligent Website Enquiry System",
] as const;

export const siteConfig = {
  phone: {
    value: "+91 70426 10557",
    status: "confirmed",
  },
  email: {
    value: emailAddress,
    status: isBusinessEmailVerified ? "confirmed" : "pending",
  },
  whatsappMessage: {
    value:
      "Hello Baizron Technology! I’m interested in exploring your AI-powered solutions, business automation, web development or digital growth services for my business. I would like to discuss my project requirements and understand how your team can help. Thank you!",
    status: "confirmed",
  },
  workingHours: {
    value: workingHours,
    status: "confirmed",
  },
  firstReplyTarget: {
    value: replyTarget,
    status: "confirmed",
  },
  retentionPeriod: {
    value: retentionPolicy,
    status: "confirmed",
  },
  abusePreventionRetention: {
    value: abusePreventionRetention,
    status: "confirmed",
  },
  demoList: {
    value: publicDemos,
    status: "confirmed",
  },
  confirmedServices: {
    value: serviceCatalogue,
    status: "confirmed",
  },
  heroContentApproval: {
    value: "approved",
    status: "confirmed",
  },
} satisfies Readonly<Record<string, SiteValue<unknown>>>;

export const siteChannels = {
  whatsappVerified: process.env.NEXT_PUBLIC_WHATSAPP_VERIFIED === "true",
  publicContactVisibility: {
    phone: true,
    email: isBusinessEmailVerified,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_VERIFIED === "true",
  },
  socialLinks: {},
} as const;

export function getConfirmedValue<T>(setting: SiteValue<T>): T | null {
  return setting.status === "confirmed" ? setting.value : null;
}

export function getServiceReadinessLabel(readiness: ServiceReadiness): string {
  switch (readiness) {
    case "approved-ready":
      return "APPROVED · DELIVERY-READY";
    case "approved-discovery":
      return "APPROVED · DISCOVERY / PILOT";
    case "planned":
      return "PLANNED";
    case "hidden":
      return "HIDDEN";
  }
}

export function isLocalPreview(
  environment: NodeJS.ProcessEnv = process.env,
): boolean {
  return (
    environment.NODE_ENV === "development" ||
    (environment.DEPLOY_ENV === "local-preview" &&
      environment.NEXT_PUBLIC_LOCAL_PREVIEW === "true")
  );
}

export function isIndexableDeployment(
  environment: NodeJS.ProcessEnv = process.env,
): boolean {
  return (
    environment.NODE_ENV === "production" &&
    environment.DEPLOY_ENV !== "preview" &&
    environment.DEPLOY_ENV !== "local-preview"
  );
}

export function getPendingSiteValues(
  config: Readonly<Record<string, SiteValue<unknown>>> = siteConfig,
): string[] {
  return Object.entries(config)
    .filter(
      ([, setting]) => setting.status === "pending" || setting.value === null,
    )
    .map(([key]) => key);
}
