export type ServicePageReadiness = "approved-ready" | "approved-discovery";

export type ServiceDetailPage = Readonly<{
  slug: string;
  category:
    | "AI & Automation"
    | "Web & App Development"
    | "SEO & Digital Marketing"
    | "Design & Branding";
  categoryHref: string;
  readiness: ServicePageReadiness;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  answerFirst: string;
  problems: readonly string[];
  capabilities: readonly string[];
  benefits: readonly string[];
  useCases: readonly { title: string; description: string }[];
  deliverables: readonly string[];
  technology: readonly string[];
  process: readonly { title: string; description: string }[];
  differentiators: readonly { title: string; description: string }[];
  related: readonly { title: string; href: string }[];
  faqs: readonly (readonly [question: string, answer: string])[];
  schemaName: string;
  schemaDescription: string;
  schemaType: string;
  visual:
    | "automation"
    | "integration"
    | "website"
    | "application"
    | "seo"
    | "marketing"
    | "ux"
    | "branding";
}>;

export const serviceDetailPages: readonly ServiceDetailPage[] = [
  {
    slug: "ai-business-automation",
    category: "AI & Automation",
    categoryHref: "/services#ai-engineering",
    readiness: "approved-discovery",
    metaTitle: "AI Business Automation Services | Baizron Technology",
    metaDescription:
      "Explore discovery-stage AI business automation for repetitive workflows, document handling, enquiries and human-reviewed business processes.",
    heroEyebrow: "DISCOVERY / PILOT · AI & AUTOMATION",
    heroTitle: "AI Business Automation for Repetitive Work",
    heroLead:
      "Assess where AI and connected workflows can reduce repetitive coordination while keeping important decisions under human review.",
    answerFirst:
      "AI business automation connects approved tools and information to help teams route requests, organize documents, prepare responses and coordinate routine steps. Baizron Technology currently offers this service as discovery and pilot work, so a specific production scope is agreed only after feasibility, data and workflow review.",
    problems: [
      "Teams repeat the same information checks across several tools.",
      "Enquiries, documents or requests arrive without a consistent routing process.",
      "Routine updates require manual copying between systems.",
      "A business wants AI assistance but needs clear review and approval boundaries.",
    ],
    capabilities: [
      "Workflow discovery and process mapping",
      "AI-assisted request routing and classification",
      "Document and data handling workflows",
      "Tool-to-tool integrations",
      "Human review checkpoints",
      "Pilot architecture and feasibility assessment",
    ],
    benefits: [
      "Less repetitive coordination",
      "More consistent handling of routine requests",
      "Clearer handoffs between people and systems",
      "A practical basis for deciding whether a pilot is worthwhile",
    ],
    useCases: [
      {
        title: "Enquiry routing",
        description:
          "Classify incoming enquiries, collect missing details and route them to the appropriate person or queue.",
      },
      {
        title: "Document processing",
        description:
          "Extract relevant fields from approved documents and prepare a structured review item.",
      },
      {
        title: "Operational updates",
        description:
          "Prepare routine updates or notifications for review before they are sent or recorded.",
      },
      {
        title: "Knowledge assistance",
        description:
          "Use approved business information to prepare grounded responses for human review.",
      },
    ],
    deliverables: [
      "Current-process and data-flow review",
      "Automation opportunity map",
      "Pilot scope and workflow design",
      "Integration and permission requirements",
      "Human review and fallback design",
      "Feasibility findings and recommended next step",
    ],
    technology: [
      "LLM and AI API integration",
      "Workflow orchestration",
      "Document and data connectors",
      "Existing business applications",
      "Human-in-the-loop controls",
    ],
    process: [
      {
        title: "Understand the work",
        description:
          "Review the current process, inputs, outputs, systems and exceptions.",
      },
      {
        title: "Define the boundary",
        description:
          "Agree which actions may be assisted, reviewed or automated.",
      },
      {
        title: "Design a pilot",
        description:
          "Define a focused workflow, permissions, integrations and success checks.",
      },
      {
        title: "Validate the next step",
        description:
          "Review feasibility, limitations and a practical production decision.",
      },
    ],
    differentiators: [
      {
        title: "Discovery before automation",
        description:
          "The workflow and risk boundary are understood before a tool is selected.",
      },
      {
        title: "Human review by design",
        description:
          "Consequential actions and uncertain results can remain behind explicit approval.",
      },
      {
        title: "Business-first scope",
        description:
          "The pilot is shaped around a real operational need, not a generic chatbot demonstration.",
      },
    ],
    related: [
      {
        title: "AI Integration & API Development",
        href: "/services/ai-integration",
      },
      {
        title: "Web Application Development",
        href: "/services/web-application-development",
      },
      { title: "Digital Marketing", href: "/services/digital-marketing" },
    ],
    faqs: [
      [
        "Is AI business automation available for production?",
        "This offering is currently discovery and pilot work. A production scope is defined only after workflow, data, integration and risk review.",
      ],
      [
        "What can be automated?",
        "A suitable pilot may route requests, classify information, extract fields, prepare responses or coordinate approved updates. The exact actions depend on the systems and permissions available.",
      ],
      [
        "Does automation replace human review?",
        "No. Human review remains appropriate for consequential decisions, uncertain results and actions that affect customers, finances or records.",
      ],
      [
        "What information is needed to start?",
        "A description of the current process, the systems involved, the expected result, exceptions and any sensitive data boundaries is a useful starting point.",
      ],
      [
        "How is project pricing determined?",
        "Pricing depends on discovery depth, integrations, data complexity, workflow boundaries and pilot scope. An estimate follows requirements review.",
      ],
    ],
    schemaName: "AI Business Automation",
    schemaDescription:
      "Discovery-stage AI business automation for repetitive workflows, document handling, enquiry routing and human-reviewed operational processes.",
    schemaType: "AI Business Automation",
    visual: "automation",
  },
  {
    slug: "ai-integration",
    category: "AI & Automation",
    categoryHref: "/services#ai-engineering",
    readiness: "approved-discovery",
    metaTitle: "AI Integration & API Development | Baizron Technology",
    metaDescription:
      "Explore discovery-stage AI integration for existing websites, applications, APIs, business knowledge and human-reviewed workflows.",
    heroEyebrow: "DISCOVERY / PILOT · AI & AUTOMATION",
    heroTitle: "AI Integration for Existing Systems",
    heroLead:
      "Connect AI capabilities to the applications, APIs and business knowledge your team already uses, with a scoped feasibility review first.",
    answerFirst:
      "AI integration connects language models or other AI capabilities with existing websites, applications, APIs and approved business information. Baizron Technology currently offers AI integration as discovery and pilot work, so compatibility, security, data access and expected behavior are reviewed before a production scope is confirmed.",
    problems: [
      "A useful AI capability is not connected to the company’s existing tools.",
      "Staff copy information between applications to complete routine tasks.",
      "A website or application needs grounded knowledge access.",
      "A team wants AI assistance but requires permission and review boundaries.",
    ],
    capabilities: [
      "LLM and AI API integration",
      "Existing website and application integration",
      "Business knowledge and document connectors",
      "Structured workflow and API connections",
      "Permission and access boundary design",
      "Pilot and feasibility assessment",
    ],
    benefits: [
      "AI capabilities placed inside a real workflow",
      "Fewer manual data transfers",
      "More relevant responses from approved knowledge",
      "Clear feasibility and integration risks before build",
    ],
    useCases: [
      {
        title: "Website assistant",
        description:
          "Connect an assistant to approved website or knowledge content with a clear handoff to a person.",
      },
      {
        title: "Internal knowledge access",
        description:
          "Help teams retrieve relevant approved information from connected documents or systems.",
      },
      {
        title: "Application enhancement",
        description:
          "Add AI-assisted drafting, classification or summarization to an existing application.",
      },
      {
        title: "Workflow connector",
        description:
          "Use AI within a defined workflow that reads approved inputs and prepares a review item.",
      },
    ],
    deliverables: [
      "Integration and compatibility review",
      "AI capability and data-source map",
      "Permission and access requirements",
      "Pilot architecture",
      "Failure and fallback design",
      "Discovery findings and next-step recommendation",
    ],
    technology: [
      "AI APIs and language models",
      "REST API integrations",
      "Existing web applications",
      "Approved document sources",
      "Human review and fallback controls",
    ],
    process: [
      {
        title: "Map the systems",
        description:
          "Review the existing application, APIs, data sources and expected workflow.",
      },
      {
        title: "Assess feasibility",
        description:
          "Identify compatibility, security, permission and data-quality constraints.",
      },
      {
        title: "Define the pilot",
        description:
          "Choose a focused integration, expected behavior and review boundaries.",
      },
      {
        title: "Validate the approach",
        description:
          "Confirm whether a production scope is appropriate and what limitations remain.",
      },
    ],
    differentiators: [
      {
        title: "Existing-system focus",
        description:
          "The integration begins with the systems and data already in use.",
      },
      {
        title: "Scoped capability",
        description:
          "A focused pilot is preferable to an broad, untested AI promise.",
      },
      {
        title: "Review and fallback",
        description:
          "Uncertain responses and unavailable tools have a clear handoff.",
      },
    ],
    related: [
      {
        title: "AI Business Automation",
        href: "/services/ai-business-automation",
      },
      {
        title: "Web Application Development",
        href: "/services/web-application-development",
      },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
    ],
    faqs: [
      [
        "Is AI integration available for production?",
        "AI integration is currently offered as discovery and pilot work. A production scope requires compatibility, security, data and workflow review.",
      ],
      [
        "Can AI be added to an existing website?",
        "Yes, where the website, APIs, data sources and permissions support it. Feasibility is assessed before implementation.",
      ],
      [
        "Can AI use our company documents?",
        "Approved documents may be connected to a focused knowledge workflow. Data quality, access and grounding boundaries are reviewed.",
      ],
      [
        "What systems can be connected?",
        "The exact systems depend on their APIs, access methods and security requirements. Existing applications and approved third-party tools are reviewed during discovery.",
      ],
      [
        "Do you guarantee AI accuracy?",
        "No. AI output should be tested and reviewed. The workflow should include fallbacks, uncertainty handling and human approval where appropriate.",
      ],
    ],
    schemaName: "AI Integration & API Development",
    schemaDescription:
      "Discovery-stage AI integration for existing websites, applications, APIs, business knowledge and human-reviewed workflows.",
    schemaType: "AI Integration & API Development",
    visual: "integration",
  },
  {
    slug: "custom-website-development",
    category: "Web & App Development",
    categoryHref: "/services#web-development",
    readiness: "approved-ready",
    metaTitle: "Custom Website Development Services | Baizron Technology",
    metaDescription:
      "Custom responsive website development with clear content structure, SEO-ready architecture, accessibility and conversion-focused journeys.",
    heroEyebrow: "WEB & APP DEVELOPMENT",
    heroTitle: "Custom Website Development for Clear Business Journeys",
    heroLead:
      "Build a responsive, maintainable business website around your audience, content, conversion goals and existing systems.",
    answerFirst:
      "Custom website development creates a responsive business website shaped around real users and a clear commercial purpose. Baizron Technology can scope business websites, corporate websites and responsive experiences with structured content, SEO-ready architecture, accessibility and practical conversion paths.",
    problems: [
      "An old website no longer reflects the business or services.",
      "Visitors cannot quickly understand the offer or next step.",
      "The current site is difficult to update or responsive across devices.",
      "Marketing, enquiries and content are disconnected from the website journey.",
    ],
    capabilities: [
      "Business and corporate website development",
      "Responsive layouts",
      "Content architecture",
      "SEO-ready page structure",
      "Accessibility-conscious implementation",
      "Performance-conscious development",
    ],
    benefits: [
      "A credible digital foundation",
      "Clearer explanation of the offer",
      "A more consistent mobile experience",
      "A practical path from visit to enquiry",
    ],
    useCases: [
      {
        title: "Corporate website",
        description:
          "Present services, company information and enquiry options in a clear, structured experience.",
      },
      {
        title: "Service-led website",
        description:
          "Explain a focused offer and guide visitors to the most relevant service or contact step.",
      },
      {
        title: "Website redesign",
        description:
          "Rework an existing site’s structure, content and user journeys without unnecessary redesign.",
      },
      {
        title: "Responsive marketing site",
        description:
          "Create a consistent experience across desktop, tablet and mobile.",
      },
    ],
    deliverables: [
      "Content and page-structure plan",
      "Responsive interface implementation",
      "Reusable content components",
      "SEO-ready metadata and headings",
      "Accessibility and performance checks",
      "Launch and support handover",
    ],
    technology: [
      "Modern web frameworks",
      "Responsive CSS",
      "Semantic HTML",
      "CMS or content integration where scoped",
      "Performance and accessibility tooling",
    ],
    process: [
      {
        title: "Understand the audience",
        description:
          "Clarify the business, target users, services and desired enquiry journey.",
      },
      {
        title: "Plan the structure",
        description:
          "Define pages, content hierarchy, navigation and conversion paths.",
      },
      {
        title: "Design and build",
        description:
          "Create responsive interfaces and implement the agreed content and integrations.",
      },
      {
        title: "Review and launch",
        description:
          "Test key journeys, responsive behavior and launch readiness.",
      },
    ],
    differentiators: [
      {
        title: "Commercial structure",
        description:
          "The page plan is shaped around what visitors need to understand and do.",
      },
      {
        title: "Connected services",
        description:
          "Web, SEO, design and marketing considerations can be planned together.",
      },
      {
        title: "Practical handover",
        description:
          "Content, ownership and support needs are clarified during scoping.",
      },
    ],
    related: [
      {
        title: "Web Application Development",
        href: "/services/web-application-development",
      },
      { title: "UI/UX Design", href: "/services/ui-ux-design" },
      { title: "SEO Services", href: "/services/seo-services" },
    ],
    faqs: [
      [
        "What is custom website development?",
        "It is a website created around a business’s content, users, systems and conversion goals rather than a generic template.",
      ],
      [
        "Can you redesign an existing website?",
        "Yes. Existing content and functionality can be reviewed so the redesign addresses genuine gaps without unnecessary changes.",
      ],
      [
        "Is SEO included?",
        "A website can include SEO-ready structure, metadata and crawlable content. Ongoing SEO work is scoped separately.",
      ],
      [
        "Will the website be responsive?",
        "Responsive behavior is part of the development approach and is checked across representative devices.",
      ],
      [
        "Can the website connect to other systems?",
        "Relevant APIs and integrations can be scoped where the existing systems support them.",
      ],
    ],
    schemaName: "Custom Website Development",
    schemaDescription:
      "Responsive custom business and corporate website development with structured content, SEO-ready architecture and conversion-focused journeys.",
    schemaType: "Custom Website Development",
    visual: "website",
  },
  {
    slug: "web-application-development",
    category: "Web & App Development",
    categoryHref: "/services#web-development",
    readiness: "approved-ready",
    metaTitle: "Web Application Development Services | Baizron Technology",
    metaDescription:
      "Custom web application development for dashboards, portals, operational workflows, API integrations and scalable foundations.",
    heroEyebrow: "WEB & APP DEVELOPMENT",
    heroTitle: "Web Application Development for Real Workflows",
    heroLead:
      "Create custom dashboards, portals and web applications around the way your team or customers need to work.",
    answerFirst:
      "Web application development creates custom browser-based tools for operational workflows, dashboards, portals and business processes. Baizron Technology can scope a web application around real users, APIs, existing systems and a scalable technical foundation.",
    problems: [
      "A spreadsheet or disconnected tool is no longer enough for a repeatable process.",
      "A team needs a focused dashboard or portal for daily work.",
      "Existing systems must exchange data through APIs.",
      "A business needs a custom workflow without an unrelated, generic product.",
    ],
    capabilities: [
      "Custom dashboards and portals",
      "Operational workflow applications",
      "API integrations",
      "Scalable application architecture",
      "Responsive interfaces",
      "Ongoing development support where scoped",
    ],
    benefits: [
      "A tool shaped around the process",
      "A clearer view of operational data",
      "Consistent workflow steps",
      "A foundation for future capabilities",
    ],
    useCases: [
      {
        title: "Operations dashboard",
        description:
          "Present status, tasks and approved data in one focused operational view.",
      },
      {
        title: "Customer portal",
        description:
          "Give users a structured way to access relevant information or complete a defined process.",
      },
      {
        title: "Internal workflow tool",
        description:
          "Replace repeated manual coordination with a guided, role-aware workflow where scoped.",
      },
      {
        title: "System-connected application",
        description:
          "Combine APIs and existing systems into a purpose-built web experience.",
      },
    ],
    deliverables: [
      "Requirements and workflow map",
      "Application architecture and scope",
      "Responsive interface implementation",
      "API and system integrations",
      "Testing and review evidence",
      "Handover and support plan",
    ],
    technology: [
      "Modern web application frameworks",
      "REST API integration",
      "Responsive interface systems",
      "Modular application architecture",
      "Existing system connectors",
    ],
    process: [
      {
        title: "Define the workflow",
        description:
          "Understand users, tasks, inputs, outputs and existing systems.",
      },
      {
        title: "Agree the scope",
        description:
          "Define application boundaries, integrations, ownership and acceptance needs.",
      },
      {
        title: "Build and review",
        description:
          "Implement the agreed workflow and review it with the responsible team.",
      },
      {
        title: "Launch and support",
        description:
          "Prepare handover, monitoring and a plan for future improvements.",
      },
    ],
    differentiators: [
      {
        title: "Process-led design",
        description:
          "The application follows the real workflow instead of forcing a generic template.",
      },
      {
        title: "Integration-aware",
        description:
          "Existing systems and API constraints are considered during scope.",
      },
      {
        title: "Modular foundation",
        description:
          "The architecture can support agreed future additions without prescribing unnecessary complexity.",
      },
    ],
    related: [
      {
        title: "AI Integration & API Development",
        href: "/services/ai-integration",
      },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
      { title: "UI/UX Design", href: "/services/ui-ux-design" },
    ],
    faqs: [
      [
        "What is a web application?",
        "A web application is a browser-based tool designed for a specific workflow, such as a dashboard, portal or operational process.",
      ],
      [
        "Can it connect to existing software?",
        "Relevant APIs and integrations can be scoped after reviewing the existing systems and access methods.",
      ],
      [
        "Is a SaaS application the same?",
        "A SaaS application usually adds subscription, account and product operations. SaaS development is a separate offering and is not automatically included.",
      ],
      [
        "How is scope agreed?",
        "The application’s users, workflows, integrations, ownership, acceptance needs and support are agreed during scoping.",
      ],
      [
        "Can the application grow later?",
        "A modular architecture can support agreed future additions, but future capabilities are not guaranteed without a defined scope.",
      ],
    ],
    schemaName: "Web Application Development",
    schemaDescription:
      "Custom web application development for dashboards, portals, operational workflows, APIs and scalable foundations.",
    schemaType: "Web Application Development",
    visual: "application",
  },
  {
    slug: "seo-services",
    category: "SEO & Digital Marketing",
    categoryHref: "/services#seo-marketing",
    readiness: "approved-ready",
    metaTitle: "SEO Services & Search Engine Optimization | Baizron",
    metaDescription:
      "Search engine optimization services covering technical SEO, on-page optimization, local search, keyword research, competitor analysis and reporting.",
    heroEyebrow: "SEO & DIGITAL MARKETING",
    heroTitle: "SEO Services Built Around Useful Search Experiences",
    heroLead:
      "Improve technical quality, content relevance and crawlability so your website can compete for meaningful search demand.",
    answerFirst:
      "SEO services improve how a website is crawled, understood and presented for relevant searches. Baizron Technology can scope technical SEO, on-page optimization, local search, keyword research, competitor analysis, backlink analysis and reporting. Rankings are affected by competition and other factors outside a provider’s control.",
    problems: [
      "A website is difficult for search engines to crawl or understand.",
      "Important pages have weak titles, headings or content structure.",
      "The business is not visible for relevant commercial queries.",
      "SEO work is disconnected from useful content and conversion journeys.",
    ],
    capabilities: [
      "Technical SEO and crawlability",
      "On-page optimization",
      "Local SEO where eligible",
      "Keyword and competitor analysis",
      "Backlink analysis",
      "Search reporting",
    ],
    benefits: [
      "A clearer search-ready website",
      "More relevant page and query alignment",
      "Better crawlability and indexability",
      "A practical SEO improvement backlog",
    ],
    useCases: [
      {
        title: "New website launch",
        description:
          "Review metadata, canonicals, sitemap, crawlability and content structure before or after launch.",
      },
      {
        title: "Underperforming service page",
        description:
          "Improve intent alignment, headings, internal links and conversion paths.",
      },
      {
        title: "Local search readiness",
        description:
          "Review eligible local signals and location-relevant content without doorway pages.",
      },
      {
        title: "SEO audit and backlog",
        description:
          "Identify prioritized technical and content issues with evidence and owners.",
      },
    ],
    deliverables: [
      "SEO audit findings",
      "Priority issue backlog",
      "Keyword-to-page mapping",
      "On-page recommendations",
      "Technical and content actions",
      "Reporting and review plan",
    ],
    technology: [
      "Crawl and page checks",
      "Search Console where access exists",
      "Keyword discovery",
      "Competitor and SERP review",
      "Structured data checks",
    ],
    process: [
      {
        title: "Review the website",
        description:
          "Check crawlability, indexability, metadata, content and internal links.",
      },
      {
        title: "Map demand to pages",
        description:
          "Connect relevant queries and intent to the most suitable existing page.",
      },
      {
        title: "Prioritize improvements",
        description:
          "Sequence technical, content and conversion actions by impact and effort.",
      },
      {
        title: "Measure and refine",
        description:
          "Review actual reporting and adjust the backlog with evidence.",
      },
    ],
    differentiators: [
      {
        title: "No ranking guarantee",
        description:
          "SEO work is described by actions and evidence, not unsupported ranking promises.",
      },
      {
        title: "Existing-page focus",
        description:
          "Useful existing pages are improved before unnecessary new routes are created.",
      },
      {
        title: "Connected growth",
        description:
          "SEO, content, development and conversion decisions are considered together.",
      },
    ],
    related: [
      { title: "Digital Marketing", href: "/services/digital-marketing" },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
      { title: "AI Search Optimization", href: "/services" },
    ],
    faqs: [
      [
        "What does SEO include?",
        "A scoped SEO engagement can include technical checks, on-page optimization, local search, keyword research, competitor analysis, backlink analysis and reporting.",
      ],
      [
        "Can SEO guarantee rankings?",
        "No. Rankings depend on competition, search demand, authority, website quality and factors outside a provider’s control.",
      ],
      [
        "Does SEO include content writing?",
        "Useful content improvements can be scoped, but the exact writing and publication workload depends on the agreed plan.",
      ],
      [
        "Is local SEO available?",
        "Local SEO can be considered where the business is genuinely eligible and serves a real customer-facing location or service area.",
      ],
      [
        "How is SEO progress measured?",
        "Search Console, analytics and agreed business outcomes can be reviewed where access exists. Missing data is reported as unavailable.",
      ],
    ],
    schemaName: "Search Engine Optimization",
    schemaDescription:
      "SEO services covering technical SEO, on-page optimization, local search, keyword research, competitor analysis and reporting.",
    schemaType: "Search Engine Optimization",
    visual: "seo",
  },
  {
    slug: "digital-marketing",
    category: "SEO & Digital Marketing",
    categoryHref: "/services#seo-marketing",
    readiness: "approved-ready",
    metaTitle: "Digital Marketing Services | Baizron Technology",
    metaDescription:
      "Digital marketing services covering paid campaigns, social media, content marketing, email, marketing automation, CRO and reporting.",
    heroEyebrow: "SEO & DIGITAL MARKETING",
    heroTitle: "Digital Marketing Connected to a Business Journey",
    heroLead:
      "Plan campaigns and customer journeys across paid, organic, content and conversion channels without promising unsupported outcomes.",
    answerFirst:
      "Digital marketing coordinates campaigns and customer journeys across channels such as paid search, social media, content, email and conversion optimization. Baizron Technology can scope campaign planning, channel execution, marketing automation, analytics and reporting around the business’s actual offer and capacity.",
    problems: [
      "Campaigns operate in separate channels without a shared journey.",
      "A business needs a more consistent content and acquisition plan.",
      "Lead or enquiry data is difficult to interpret.",
      "Marketing automation is needed for routine follow-up or segmentation.",
    ],
    capabilities: [
      "Google Ads and PPC",
      "Meta Ads",
      "Social media marketing",
      "Content marketing",
      "Email marketing",
      "Marketing automation",
      "Conversion rate optimization",
      "Marketing analytics and reporting",
    ],
    benefits: [
      "A more consistent acquisition approach",
      "Clearer campaign and content roles",
      "Better connection between traffic and enquiry journeys",
      "A practical reporting and optimization plan",
    ],
    useCases: [
      {
        title: "Lead-generation campaign",
        description:
          "Connect paid or organic traffic to a relevant landing page and enquiry journey.",
      },
      {
        title: "Social media plan",
        description:
          "Coordinate recurring content, campaign themes and audience-specific messages.",
      },
      {
        title: "Email nurture",
        description:
          "Use approved audience segments and messages for routine follow-up or education.",
      },
      {
        title: "Conversion improvement",
        description:
          "Review page usefulness, CTA placement, form friction and confirmed enquiry outcomes.",
      },
    ],
    deliverables: [
      "Channel and campaign plan",
      "Audience and message framework",
      "Content or campaign assets where scoped",
      "Landing-page and conversion recommendations",
      "Automation and reporting setup where scoped",
      "Review and optimization backlog",
    ],
    technology: [
      "Google Ads and PPC",
      "Meta Ads",
      "Email marketing platforms",
      "Marketing automation",
      "Analytics and reporting",
      "Conversion optimization",
    ],
    process: [
      {
        title: "Define the objective",
        description:
          "Clarify the audience, offer, commercial goal and capacity to respond.",
      },
      {
        title: "Choose channels",
        description:
          "Select relevant channels and define their role in the customer journey.",
      },
      {
        title: "Create and launch",
        description:
          "Prepare the agreed campaign, content or automation scope.",
      },
      {
        title: "Review and optimize",
        description:
          "Use actual reporting and feedback to improve the next iteration.",
      },
    ],
    differentiators: [
      {
        title: "Journey-first planning",
        description:
          "Channel activity is connected to the customer’s next useful step.",
      },
      {
        title: "Evidence-led review",
        description:
          "Reporting is discussed with limitations and missing data clearly stated.",
      },
      {
        title: "Connected capabilities",
        description:
          "SEO, web, creative and automation can support one campaign where appropriate.",
      },
    ],
    related: [
      { title: "SEO Services", href: "/services/seo-services" },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
      {
        title: "Graphic Design & Branding",
        href: "/services/graphic-design-branding",
      },
    ],
    faqs: [
      [
        "What digital marketing services are available?",
        "Available services include Google Ads/PPC, Meta Ads, social media marketing, content, email, marketing automation, conversion optimization and reporting.",
      ],
      [
        "Does digital marketing guarantee leads?",
        "No. Campaign results depend on offer relevance, audience, competition, budget, landing page quality and follow-up capacity.",
      ],
      [
        "Can SEO and digital marketing be scoped together?",
        "Yes. SEO and paid or organic channel planning can be considered together when the business goal and audience support it.",
      ],
      [
        "Is marketing automation included?",
        "Marketing automation can be scoped for approved routine follow-up, segmentation or workflow steps. Exact tools and permissions are agreed first.",
      ],
      [
        "How is campaign performance reported?",
        "Reporting depends on approved analytics and platform access. Missing or incomplete data is clearly identified.",
      ],
    ],
    schemaName: "Digital Marketing",
    schemaDescription:
      "Digital marketing services covering paid campaigns, social media, content, email, marketing automation, conversion optimization and reporting.",
    schemaType: "Digital Marketing",
    visual: "marketing",
  },
  {
    slug: "ui-ux-design",
    category: "Design & Branding",
    categoryHref: "/services#design-branding",
    readiness: "approved-ready",
    metaTitle: "UI/UX Design Services | Baizron Technology",
    metaDescription:
      "UI/UX design services for user journeys, wireframes, prototypes, interface systems and usability improvements.",
    heroEyebrow: "DESIGN & BRANDING",
    heroTitle: "UI/UX Design for Clearer Digital Experiences",
    heroLead:
      "Shape user journeys, interfaces and prototypes around real tasks, clear content and accessible interaction.",
    answerFirst:
      "UI/UX design improves how people understand and use a website or application. Baizron Technology can scope user journeys, wireframes, prototypes, interface systems and usability improvements for digital products and business journeys.",
    problems: [
      "A website or application has too many steps for a simple task.",
      "Users cannot quickly understand navigation, forms or key information.",
      "A product interface is inconsistent across screens.",
      "A team needs a prototype before committing to development.",
    ],
    capabilities: [
      "User journeys",
      "Wireframes and prototypes",
      "Interface design",
      "Interface systems",
      "Usability improvements",
      "Website and application design",
    ],
    benefits: [
      "A clearer user journey",
      "More consistent interface decisions",
      "Earlier validation before development",
      "A stronger basis for accessible implementation",
    ],
    useCases: [
      {
        title: "Website journey",
        description:
          "Clarify navigation, service pages and enquiry paths around visitor questions.",
      },
      {
        title: "Dashboard design",
        description:
          "Organize operational data and tasks into a focused, understandable interface.",
      },
      {
        title: "Prototype validation",
        description: "Test a proposed workflow before full development.",
      },
      {
        title: "Usability improvement",
        description:
          "Review friction in an existing journey and prioritize focused fixes.",
      },
    ],
    deliverables: [
      "User and journey review",
      "Information architecture",
      "Wireframes or prototypes",
      "Interface design files",
      "Reusable interface patterns",
      "Design handover and implementation notes",
    ],
    technology: [
      "User journey mapping",
      "Wireframing and prototyping",
      "Interface systems",
      "Responsive design",
      "Accessibility-conscious patterns",
    ],
    process: [
      {
        title: "Understand the task",
        description:
          "Review users, goals, content, constraints and current friction.",
      },
      {
        title: "Structure the journey",
        description:
          "Define information architecture, navigation and key interaction steps.",
      },
      {
        title: "Prototype the experience",
        description: "Create focused wireframes or prototypes for review.",
      },
      {
        title: "Prepare implementation",
        description: "Document interface patterns and handover needs.",
      },
    ],
    differentiators: [
      {
        title: "Task-led design",
        description:
          "The interface supports a real task rather than a visual showcase.",
      },
      {
        title: "Implementation-aware",
        description:
          "Design decisions consider responsive behavior and development handover.",
      },
      {
        title: "Connected brand",
        description:
          "UI patterns can align with the wider brand and creative system.",
      },
    ],
    related: [
      {
        title: "Web Application Development",
        href: "/services/web-application-development",
      },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
      {
        title: "Graphic Design & Branding",
        href: "/services/graphic-design-branding",
      },
    ],
    faqs: [
      [
        "What does UI/UX design include?",
        "A scoped engagement can include user journeys, wireframes, prototypes, interface design, interface systems and usability improvements.",
      ],
      [
        "Is UX different from UI?",
        "UX focuses on the overall journey and task flow; UI focuses on the interface people interact with. They are usually considered together.",
      ],
      [
        "Can you prototype before development?",
        "Yes. Focused prototypes can be used to validate a workflow before full implementation.",
      ],
      [
        "Do you design mobile interfaces?",
        "Responsive behavior and representative mobile states can be included in the design scope.",
      ],
      [
        "Can existing interfaces be improved?",
        "Yes. An existing website or application can be reviewed for usability, consistency and focused redesign priorities.",
      ],
    ],
    schemaName: "UI/UX Design",
    schemaDescription:
      "UI/UX design services for user journeys, wireframes, prototypes, interface systems and usability improvements.",
    schemaType: "UI/UX Design",
    visual: "ux",
  },
  {
    slug: "graphic-design-branding",
    category: "Design & Branding",
    categoryHref: "/services#design-branding",
    readiness: "approved-ready",
    metaTitle: "Graphic Design & Branding Services | Baizron Technology",
    metaDescription:
      "Graphic design and branding services for logo design, brand identity, corporate branding, marketing assets and consistent visual systems.",
    heroEyebrow: "DESIGN & BRANDING",
    heroTitle: "Graphic Design & Branding for a Consistent Business Presence",
    heroLead:
      "Create practical visual identity and creative assets that stay consistent across websites, applications and business communication.",
    answerFirst:
      "Graphic design and branding combine visual identity, logo and brand design, corporate creative and recurring marketing assets. Baizron Technology can scope graphic design, logo design, brand identity, corporate branding, social creative and marketing collateral around the business’s real channels and use cases.",
    problems: [
      "A business uses inconsistent visuals across channels.",
      "A logo or identity no longer fits the company’s current offer.",
      "Marketing and communication assets need a reusable visual system.",
      "A website or application needs a consistent visual language.",
    ],
    capabilities: [
      "Graphic design",
      "Logo design",
      "Brand identity",
      "Corporate branding",
      "Social media creative",
      "Marketing collateral",
      "Digital creative systems",
    ],
    benefits: [
      "A more consistent brand presence",
      "Reusable visual directions",
      "Clearer identity across channels",
      "A practical basis for future creative work",
    ],
    useCases: [
      {
        title: "New brand identity",
        description:
          "Define a logo, visual direction and practical identity elements for a current business offer.",
      },
      {
        title: "Brand refresh",
        description:
          "Review an existing identity and prioritize updates that improve consistency.",
      },
      {
        title: "Marketing assets",
        description:
          "Create recurring campaign, social or corporate creative within a defined visual system.",
      },
      {
        title: "Digital creative system",
        description:
          "Extend brand decisions into website, application and communication design.",
      },
    ],
    deliverables: [
      "Creative brief and requirements",
      "Logo or identity direction where scoped",
      "Brand color and typography guidance",
      "Reusable graphic assets",
      "Marketing or social creative",
      "Usage and handover guidance",
    ],
    technology: [
      "Graphic and identity design",
      "Logo and brand systems",
      "Digital creative production",
      "Marketing collateral",
      "Website and application visual consistency",
    ],
    process: [
      {
        title: "Clarify the brand",
        description:
          "Review the business, audience, offer, channels and current visual problems.",
      },
      {
        title: "Set the direction",
        description:
          "Agree a visual direction and the assets required for the scope.",
      },
      {
        title: "Create and review",
        description:
          "Develop the selected identity or creative assets and review them with the team.",
      },
      {
        title: "Prepare the system",
        description:
          "Provide the agreed files, usage guidance and reusable patterns.",
      },
    ],
    differentiators: [
      {
        title: "Use-case led",
        description:
          "Creative decisions are shaped by where the brand will actually appear.",
      },
      {
        title: "System-minded",
        description:
          "Recurring assets are designed to remain consistent rather than as isolated pieces.",
      },
      {
        title: "Connected digital design",
        description:
          "Brand decisions can align with website, application and marketing design.",
      },
    ],
    related: [
      { title: "UI/UX Design", href: "/services/ui-ux-design" },
      {
        title: "Custom Website Development",
        href: "/services/custom-website-development",
      },
      { title: "Digital Marketing", href: "/services/digital-marketing" },
    ],
    faqs: [
      [
        "What is included in graphic design and branding?",
        "A scoped engagement can include graphic design, logo design, brand identity, corporate branding, social creative and marketing collateral.",
      ],
      [
        "Is a complete brand identity included?",
        "A complete identity can be scoped, but the exact deliverables and review stages are agreed before work begins.",
      ],
      [
        "Can an existing brand be refreshed?",
        "Yes. Existing assets and use cases can be reviewed so the refresh addresses genuine gaps.",
      ],
      [
        "Can brand design support a website?",
        "Yes. Brand decisions can be connected to website and application design when the scope includes those channels.",
      ],
      [
        "Do you provide source files?",
        "Source-file and usage rights are clarified during project scoping and the agreed proposal.",
      ],
    ],
    schemaName: "Graphic Design & Branding",
    schemaDescription:
      "Graphic design and branding services for logo design, brand identity, corporate branding, marketing assets and visual systems.",
    schemaType: "Graphic Design & Branding",
    visual: "branding",
  },
] as const;

export function getServiceDetailPage(slug: string) {
  return serviceDetailPages.find((page) => page.slug === slug);
}
