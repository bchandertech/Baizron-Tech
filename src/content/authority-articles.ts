import type { InsightArticle } from "./insights";

const service = (title: string, href: string) => ({ title, href });
const source = (title: string, url: string) => ({ title, url });

const rawAuthorityArticles: readonly InsightArticle[] = [
  {
    slug: "how-ai-automation-can-help-small-businesses",
    categoryId: "ai-automation",
    category: "AI & Automation",
    title: "How AI Automation Can Help Small Businesses",
    excerpt:
      "A practical guide to using AI automation for repetitive work, customer coordination and internal workflows without giving up human control.",
    author: "Baizron Technology",
    tags: ["AI automation", "small business", "workflow"],
    searchTerms: [
      "how AI automation can help small businesses",
      "AI automation for small business",
      "business automation examples",
    ],
    visual: "automation",
    status: "draft",
    keyTakeaways: [
      "Start with a measurable repetitive process.",
      "Keep consequential decisions under human approval.",
      "Measure quality and recovery, not only time saved.",
    ],
    sections: [
      {
        heading: "Where automation creates useful leverage",
        paragraphs: [
          "AI automation is most useful when a small team repeatedly interprets information, routes a request or prepares a first draft. A customer enquiry may need intent classification, missing-field checks and a review-ready response. A document may need relevant fields extracted before a person verifies them. These tasks are candidates because the input varies, but the workflow and expected result are still clear.",
          "The benefit is not that AI removes every manual step. It is that a person spends less time on predictable coordination and more time on judgment, exceptions and customer conversations. A useful pilot should reduce a defined burden without making the process harder to understand.",
        ],
      },
      {
        heading: "A small-business automation map",
        paragraphs: [
          "Begin with a process that happens frequently, has an observable result and can be checked by a responsible person. Typical examples include enquiry routing, document organization, appointment follow-up preparation, internal knowledge retrieval and routine status updates. Avoid starting with an irreversible customer commitment or a financial decision.",
          "For each candidate, record the input, system of record, decision points, approval step, output and exception path. A hypothetical example: a service enquiry arrives by email. Software checks required fields, AI drafts a classification and summary, then a person confirms the route and response. The system never sends the customer reply without approval.",
        ],
      },
      {
        heading: "Controls that make a pilot dependable",
        paragraphs: [
          "Use the smallest permissions that complete the task. Keep source documents, tool access and data retention explicit. Validate structured inputs, log important actions and provide a clear handoff when confidence is low or a tool fails. Consequential actions—sending a commitment, changing a financial record or contacting a customer—should remain behind approval.",
          "Evaluate the pilot against the existing process. Compare time, completeness, rework, escalation and customer clarity. A faster output that requires more correction is not automatically a win. Include unusual cases in the test set because exceptions reveal whether the workflow is truly understandable.",
        ],
      },
      {
        heading: "A practical first 30-day sequence",
        paragraphs: [
          "In week one, select one process and write its current steps. In week two, define the automation boundary, permissions and expected result. In week three, build a limited pilot with review and fallback paths. In week four, run representative cases, compare them with the manual baseline and decide whether to refine, stop or expand.",
          "A responsible next step is not always a production build. A feasibility review may show that a rules-based form, a simple integration or a clearer queue solves the problem with less risk. Choose the lightest effective intervention.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best AI automation for a small business?",
        answer:
          "The best first automation is a frequent, repetitive process with a clear output and a person who can review exceptions. Enquiry routing, document organization and routine response preparation are common starting points.",
      },
      {
        question: "Can AI automation replace employees?",
        answer:
          "It can reduce repetitive coordination, but it should not automatically replace judgment, customer accountability or consequential decisions. A responsible design assigns clear review and escalation boundaries.",
      },
      {
        question: "How much does AI automation cost?",
        answer:
          "Cost depends on workflow complexity, integrations, data access, security, testing and support. A feasibility review should produce a scoped estimate rather than a generic package price.",
      },
    ],
    sources: [
      source(
        "NIST AI Risk Management Framework",
        "https://www.nist.gov/itl/ai-risk-management-framework",
      ),
      source(
        "OWASP Top 10 for LLM Applications",
        "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      ),
      source(
        "Microsoft Responsible AI principles",
        "https://www.microsoft.com/en-us/ai/responsible-ai",
      ),
    ],
    relatedServiceLinks: [
      service("AI Business Automation", "/services/ai-business-automation"),
      service("AI Integration & API Development", "/services/ai-integration"),
    ],
    relatedArticleLinks: [
      {
        title: "How AI Automation Can Help Small Businesses",
        href: "/blog/how-ai-automation-can-help-small-businesses",
      },
    ],
    cta: {
      heading: "Need a focused automation pilot?",
      text: "Discuss one repetitive process, the systems involved and the review boundaries that matter.",
      href: "/contact",
      label: "Start a discovery conversation",
    },
  },
  {
    slug: "how-to-integrate-ai-into-existing-business-systems",
    categoryId: "ai-automation",
    category: "AI & Automation",
    title: "How to Integrate AI into Existing Business Systems",
    excerpt:
      "A system-first approach to connecting AI with existing websites, applications, APIs and approved business knowledge.",
    author: "Baizron Technology",
    tags: ["AI integration", "API", "existing systems"],
    searchTerms: [
      "how to integrate AI into existing business systems",
      "AI integration existing systems",
      "AI API integration",
    ],
    visual: "agents",
    status: "draft",
    keyTakeaways: [
      "Map current systems and data before choosing a model.",
      "Define permissions and source boundaries.",
      "Test failure, ambiguity and unavailable-tool paths.",
    ],
    sections: [
      {
        heading: "Start with the system, not the model",
        paragraphs: [
          "An AI integration is a change to a workflow, not a standalone feature. Before choosing a model or API, identify the application, system of record, approved data sources, user role and expected output. A useful integration may read a customer record, prepare a draft, classify a request or call another service—but every action needs a clear owner.",
          "Document what is authoritative. If a CRM stores the current customer status, a model should not invent a replacement. If a knowledge document is outdated, the workflow should expose that uncertainty or require a person to confirm the source.",
        ],
      },
      {
        heading: "Choose a narrow integration pattern",
        paragraphs: [
          "Common patterns include an assistant that retrieves approved knowledge, an application that sends structured input to an AI API, or a workflow that calls an AI capability before a human approval step. Keep the pattern narrow enough to test. A broad assistant with access to every system is harder to secure, explain and recover.",
          "For a hypothetical internal knowledge workflow, a user asks a question, the application retrieves approved documents, the model drafts an answer with source references, and a person checks the result before using it in a customer response. The model does not edit the source documents.",
        ],
      },
      {
        heading: "Design permissions, grounding and fallback",
        paragraphs: [
          "Use role-based access and the least privilege required. Validate the model’s inputs and outputs. If the workflow depends on structured data, require a schema and reject malformed results. For grounded answers, identify the source document or record used; do not present a model’s paraphrase as a verified system fact.",
          "Define behavior for unavailable APIs, ambiguous requests, missing records and low-confidence output. A dependable system stops, explains the limitation and hands off to a person rather than producing a plausible but unsupported result.",
        ],
      },
      {
        heading: "Validate the integration in representative cases",
        paragraphs: [
          "Test normal cases, incomplete inputs, conflicting records, permission failures and tool outages. Compare expected behavior with the actual result. Log the source, action and review state needed to diagnose a failure without storing unnecessary sensitive data.",
          "A production decision should include compatibility, security, cost, data quality and operational ownership. If the integration cannot meet those requirements, a smaller pilot or a deterministic integration may be the better next step.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can AI be added to an existing application?",
        answer:
          "Yes, where the application has a suitable API, data access and permission boundary. A feasibility review should identify the exact workflow and systems before implementation.",
      },
      {
        question: "Does AI integration require a new database?",
        answer:
          "Not always. Some integrations read approved documents or call existing APIs. A new data store may be appropriate for retrieval, logging or workflow state, but it should be justified.",
      },
      {
        question: "How do you prevent AI from changing the wrong record?",
        answer:
          "Use least privilege, structured inputs, validation, explicit approval and a clear system of record. Destructive or consequential actions should remain behind a human confirmation.",
      },
    ],
    sources: [
      source(
        "Microsoft Azure OpenAI overview",
        "https://learn.microsoft.com/en-us/azure/ai-services/openai/overview",
      ),
      source(
        "NIST AI Risk Management Framework",
        "https://www.nist.gov/itl/ai-risk-management-framework",
      ),
      source(
        "OWASP Top 10 for LLM Applications",
        "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      ),
    ],
    relatedServiceLinks: [
      service("AI Integration & API Development", "/services/ai-integration"),
      service(
        "Web Application Development",
        "/services/web-application-development",
      ),
    ],
    relatedArticleLinks: [
      {
        title: "How to Integrate AI into Existing Business Systems",
        href: "/blog/how-to-integrate-ai-into-existing-business-systems",
      },
    ],
    cta: {
      heading: "Connecting AI to existing systems?",
      text: "Review the application, APIs, data sources and approval boundaries before choosing a model.",
      href: "/contact",
      label: "Discuss AI integration",
    },
  },
  {
    slug: "custom-website-vs-website-builder",
    categoryId: "web-software",
    category: "Web & App Development",
    title: "Custom Website vs Website Builder",
    excerpt:
      "Compare custom development and website builders by control, maintenance, integrations, SEO, accessibility and long-term ownership.",
    author: "Baizron Technology",
    tags: ["custom website", "website builder", "web development"],
    searchTerms: [
      "custom website vs website builder",
      "custom website builder comparison",
      "should I use a website builder",
    ],
    visual: "web",
    status: "draft",
    keyTakeaways: [
      "Builders favor speed and standard patterns.",
      "Custom development favors unique workflows and control.",
      "Choose by the next two years of real requirements.",
    ],
    sections: [
      {
        heading: "The decision is about control and change",
        paragraphs: [
          "A website builder is a hosted product with templates, editing tools and predefined integrations. Custom development creates a website around a chosen framework, content model and hosting design. A builder can be faster for a standard brochure website; custom development is more suitable when the journey, integration or content structure is genuinely different.",
          "The right choice depends on the work the website must perform. A small firm with a standard service list and a contact form may not need custom code. A business with complex service taxonomy, multi-system enquiries or a distinctive conversion journey may outgrow a builder’s patterns.",
        ],
      },
      {
        heading: "Comparison: builder vs custom website",
        paragraphs: [
          "Website builders generally offer faster setup, managed hosting, templates and lower initial effort. Their limits appear when a required interaction, data model or design behavior does not fit the platform. Custom websites generally offer more control over architecture, performance, accessibility and integrations, but require more planning, development and ongoing ownership.",
          "A hypothetical example: a consultant needs five service pages and a contact form. A builder may be sufficient. A B2B firm needs service-specific enquiry fields, CRM routing, region-aware content and a custom knowledge hub. A custom build may be justified because the workflow is part of the commercial proposition.",
        ],
      },
      {
        heading: "SEO, accessibility and ownership",
        paragraphs: [
          "A builder can support search-ready pages, but its templates, URLs, redirects and schema options may be constrained. Custom development can implement precise structure, but only if the team follows accessible, crawlable patterns. Neither option is automatically better for SEO. The important questions are indexability, useful content, internal links, canonical behavior and page quality.",
          "Ownership also matters. Review export rights, hosting dependency, subscription terms and whether the content can move to another platform. A custom site may have more technical ownership; a builder may make the platform responsible for hosting and updates.",
        ],
      },
      {
        heading: "A decision checklist",
        paragraphs: [
          "List the required pages, enquiry fields, integrations, content updates, languages, accessibility needs and reporting. Estimate the cost of changing those requirements in each option. Ask whether a standard template will still serve the business in two years.",
          "Choose the builder when speed, managed hosting and standard patterns are more valuable than custom control. Choose custom development when the website is a core operating or commercial system and the extra control is expected to produce a measurable benefit.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a custom website better than a website builder?",
        answer:
          "Not automatically. A custom website offers more control, while a builder offers speed and managed hosting. The better choice depends on the required workflow, integrations, content and long-term ownership.",
      },
      {
        question: "Can a website builder rank on Google?",
        answer:
          "Yes, a builder can support search-ready pages. Ranking depends on useful content, crawlability, page quality, links and competition—not only the platform.",
      },
      {
        question: "Can I move from a builder to a custom website?",
        answer:
          "Usually, but export and redirect complexity vary. Inventory URLs, content, forms, analytics, integrations and ownership before a migration.",
      },
    ],
    sources: [
      source(
        "Google SEO Starter Guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      ),
      source(
        "W3C WCAG 2.2 quick reference",
        "https://www.w3.org/WAI/WCAG22/quickref/",
      ),
      source("web.dev Learn Design", "https://web.dev/learn/design"),
    ],
    relatedServiceLinks: [
      service(
        "Custom Website Development",
        "/services/custom-website-development",
      ),
      service("UI/UX Design", "/services/ui-ux-design"),
    ],
    relatedArticleLinks: [
      {
        title: "Custom Web Application Development: A Business Guide",
        href: "/blog/custom-web-application-development-business-guide",
      },
    ],
    cta: {
      heading: "Deciding between a builder and custom development?",
      text: "Map the required journeys, integrations and long-term ownership before choosing a platform.",
      href: "/contact",
      label: "Discuss your website",
    },
  },
  {
    slug: "custom-web-application-development-business-guide",
    categoryId: "web-software",
    category: "Web & App Development",
    title: "Custom Web Application Development: A Business Guide",
    excerpt:
      "A business guide to scoping, building and maintaining a custom web application around real workflows and system constraints.",
    author: "Baizron Technology",
    tags: ["web application", "custom software", "business guide"],
    searchTerms: [
      "custom web application development",
      "custom web app development guide",
      "business web application",
    ],
    visual: "web",
    status: "draft",
    keyTakeaways: [
      "Define a real workflow before choosing architecture.",
      "Scope integrations and ownership explicitly.",
      "Validate with representative users and failure cases.",
    ],
    sections: [
      {
        heading: "When a custom web application makes sense",
        paragraphs: [
          "A custom web application is appropriate when a business needs a workflow, data model or user experience that a standard website or off-the-shelf product cannot support well. A customer portal, internal workflow tool, operations dashboard or system-connected application may justify custom development because the software is part of the operation.",
          "The business case should be specific. Identify the repeated task, responsible role, current delay, data source and expected result. A hypothetical operations team may need one dashboard that combines approved task records, status updates and escalation rules. The application is valuable because it removes repeated manual coordination—not because it has a modern interface.",
        ],
      },
      {
        heading: "Scope the workflow and boundaries",
        paragraphs: [
          "Write down users, roles, tasks, inputs, outputs, decisions and exceptions. Define the system of record for each important data item. Agree which actions require approval and which records may be edited. This prevents the application from becoming a visual shell around an unclear process.",
          "Scope integrations separately. A CRM, accounting system or document service may have API limits, permissions, rate limits and data-quality constraints. A production estimate should include compatibility, authentication, error handling and ownership—not only the visible screens.",
        ],
      },
      {
        heading: "Architecture and delivery choices",
        paragraphs: [
          "Choose a modular architecture that fits the known workflow. A small application may need a focused backend, database and responsive interface. A larger one may require separate services, queues or audit records. Avoid unnecessary distributed complexity, but do not hide important boundaries inside a single untestable module.",
          "Plan acceptance criteria for important tasks. Test permissions, incomplete data, unavailable integrations, concurrent updates and recovery. A successful demo is not enough; representative users should complete the real task and explain whether the application reduces confusion or rework.",
        ],
      },
      {
        heading: "Ownership, support and future change",
        paragraphs: [
          "Agree who owns the source, deployment, secrets, data and support process. Document the architecture, data model and operational runbook. Define monitoring, backups, dependency updates and how a defect is escalated.",
          "A custom application should have a planned improvement path. Prioritize changes by user impact, operational risk and evidence. A modular foundation can support agreed future additions without prescribing every hypothetical feature.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does custom web application development cost?",
        answer:
          "Cost depends on workflow complexity, integrations, roles, security, data migration, testing and support. A discovery phase should produce a scoped estimate and assumptions.",
      },
      {
        question: "How long does a custom web app take?",
        answer:
          "A focused application may take several weeks or months; larger systems take longer. Timeline depends on requirements clarity, integration access, review cycles and testing.",
      },
      {
        question: "Do I need a custom app or a website?",
        answer:
          "A website primarily presents information and guides a journey. A web application supports repeated tasks, user roles, data changes or system-connected workflows.",
      },
    ],
    sources: [
      source(
        "OWASP Application Security Verification Standard",
        "https://owasp.org/www-project-application-security-verification-standard/",
      ),
      source(
        "NIST Cybersecurity Framework",
        "https://www.nist.gov/cyberframework",
      ),
      source(
        "W3C WCAG 2.2 quick reference",
        "https://www.w3.org/WAI/WCAG22/quickref/",
      ),
    ],
    relatedServiceLinks: [
      service(
        "Web Application Development",
        "/services/web-application-development",
      ),
      service("UI/UX Design", "/services/ui-ux-design"),
    ],
    relatedArticleLinks: [
      {
        title: "Custom Website vs Website Builder",
        href: "/blog/custom-website-vs-website-builder",
      },
    ],
    cta: {
      heading: "Planning a custom web application?",
      text: "Start with the workflow, roles, systems of record and approval boundaries.",
      href: "/contact",
      label: "Discuss application scope",
    },
  },
  {
    slug: "technical-seo-checklist-for-business-websites",
    categoryId: "seo-geo",
    category: "SEO & Digital Marketing",
    title: "Technical SEO Checklist for Business Websites",
    excerpt:
      "A practical technical SEO checklist for crawlability, indexability, canonicals, metadata, sitemap, rendering and internal links.",
    author: "Baizron Technology",
    tags: ["technical SEO", "SEO checklist", "indexability"],
    searchTerms: [
      "technical SEO checklist for business websites",
      "technical SEO checklist",
      "business website SEO checklist",
    ],
    visual: "seo",
    status: "draft",
    keyTakeaways: [
      "Check raw and rendered responses.",
      "Use canonicals and sitemap for eligible pages.",
      "Test mobile, internal links and status codes.",
    ],
    sections: [
      {
        heading: "Crawlability and HTTP responses",
        paragraphs: [
          "Start by checking that important URLs return a 200 response, redirect expected old URLs with a permanent redirect and return a genuine 404 or 410 for removed content with no equivalent. Review robots.txt and server directives to confirm that crawlers are not accidentally blocked. A robots rule should not be used to solve a duplicate-content or canonical problem.",
          "Crawl the important routes and assets. Confirm that navigation links are crawlable HTML links and that essential content is present in the rendered page. A JavaScript-only link or interaction may be invisible to some crawlers or assistive technologies.",
        ],
      },
      {
        heading: "Indexability, canonicals and sitemap",
        paragraphs: [
          "For each important page, check the raw response and rendered HTML for noindex directives, canonical references and duplicate URL variants. A canonical should identify the preferred equivalent URL. Do not canonicalize a page to a different topic simply to consolidate authority.",
          "The sitemap should contain eligible canonical URLs, not redirects, error pages or intentionally noindex pages. Review www/non-www, HTTP/HTTPS, trailing-slash and parameter variants. The preferred hostname should be consistent across links, canonicals, sitemap and schema.",
        ],
      },
      {
        heading: "Metadata, content and internal links",
        paragraphs: [
          "Use a unique, descriptive title and meta description for each important page. The title should reflect the page’s purpose; the description should explain the result a reader can expect. A duplicate title or description is a maintenance problem, not a reason to keyword-stuff.",
          "Use one clear H1 and descriptive H2/H3 headings. Link from relevant pages to the best related service or article. Avoid orphan pages and near-identical location or service variations. A useful internal-link path should help a person move from a general question to the appropriate commercial page.",
        ],
      },
      {
        heading: "Rendering, mobile and ongoing checks",
        paragraphs: [
          "Test mobile layouts, zoom, keyboard navigation, focus visibility and text contrast. Important content should remain available without a hover interaction. Check that forms explain requirements and errors clearly.",
          "After a release, verify critical URLs, sitemap entries, canonicals, robots directives and page responses. Use Search Console or Bing Webmaster Tools when owner access exists, but distinguish observed data from assumptions. A technical checklist is a repeatable process, not a one-time score.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is included in a technical SEO checklist?",
        answer:
          "A technical checklist covers crawlability, HTTP responses, robots, canonicals, sitemap, indexability, metadata, rendering, mobile behavior, internal links and ongoing release checks.",
      },
      {
        question: "Should every page be in the sitemap?",
        answer:
          "No. A sitemap should contain eligible canonical URLs that the site intends to make discoverable. Redirects, errors and noindex pages should not be included.",
      },
      {
        question: "Can technical SEO guarantee rankings?",
        answer:
          "No. Technical SEO improves crawlability and clarity, but rankings also depend on relevance, content quality, competition, links and other factors outside a single page.",
      },
    ],
    sources: [
      source(
        "Google SEO Starter Guide",
        "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      ),
      source(
        "Google Search Essentials",
        "https://developers.google.com/search/docs/essentials",
      ),
      source(
        "Bing Webmaster Guidelines",
        "https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a",
      ),
    ],
    relatedServiceLinks: [
      service("SEO Services", "/services/seo-services"),
      service(
        "Custom Website Development",
        "/services/custom-website-development",
      ),
    ],
    relatedArticleLinks: [
      {
        title: "Digital Marketing Strategies for Small Businesses",
        href: "/blog/digital-marketing-strategies-for-small-businesses",
      },
    ],
    cta: {
      heading: "Need a technical SEO review?",
      text: "Check the critical routes, canonicals, sitemap, rendering and internal links before the next release.",
      href: "/contact",
      label: "Request an SEO review",
    },
  },
  {
    slug: "digital-marketing-strategies-for-small-businesses",
    categoryId: "seo-geo",
    category: "SEO & Digital Marketing",
    title: "Digital Marketing Strategies for Small Businesses",
    excerpt:
      "A focused strategy for choosing channels, creating useful content, measuring enquiries and improving the customer journey.",
    author: "Baizron Technology",
    tags: ["digital marketing", "small business", "lead generation"],
    searchTerms: [
      "digital marketing strategies for small businesses",
      "small business digital marketing",
      "digital marketing plan",
    ],
    visual: "seo",
    status: "draft",
    keyTakeaways: [
      "Choose channels by customer journey, not trend.",
      "Connect every campaign to a useful next step.",
      "Measure qualified enquiries and response capacity.",
    ],
    sections: [
      {
        heading: "Build the strategy around a real customer journey",
        paragraphs: [
          "A small business should not adopt every channel. Start with how a customer discovers the offer, compares options, asks a question and decides to enquire. Identify the information missing at each step. A channel is useful when it delivers the right person to the right next action.",
          "For a hypothetical local service firm, organic search may capture high-intent questions, email may nurture a consideration stage and a short paid campaign may test a specific offer. The channels work together only if the landing page, follow-up and response process are ready.",
        ],
      },
      {
        heading: "Prioritize useful content and service pages",
        paragraphs: [
          "Create content that answers a real question and connects to the most relevant service page. An informational article can explain the problem, comparison or process. A commercial page should clarify scope, suitability, proof and the next step. Avoid publishing near-identical pages for every keyword variation.",
          "A useful content plan includes a primary audience, question, intent, source, CTA and internal links. Reuse the same core expertise across search, social and email, but adapt the format to the channel rather than copying every message.",
        ],
      },
      {
        heading: "Use paid media as a test, not a substitute",
        paragraphs: [
          "Paid campaigns can test a specific offer or audience quickly, but they do not fix a weak page, unclear promise or slow response. Before spending, define the audience, offer, destination, conversion event and acceptable cost. Track the result with actual reporting and limitations clearly stated.",
          "A campaign may generate clicks without qualified enquiries. Review the landing page, form friction, response time and lead quality. The objective is a useful commercial outcome, not a high vanity metric.",
        ],
      },
      {
        heading: "Measure and improve the next decision",
        paragraphs: [
          "Define the conversion that matters: a qualified enquiry, booked consultation or completed purchase. Use analytics and CRM records where owner access exists. Separate observed data from estimates and do not invent attribution when a customer journey crosses channels.",
          "Run a monthly review of channel role, lead quality, response capacity, page behavior and content gaps. Improve the limiting step. A small business usually benefits more from a focused, consistent customer journey than from spreading effort across every available channel.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "What digital marketing strategy is best for a small business?",
        answer:
          "A focused strategy should choose channels by customer journey, capacity and commercial fit. Organic search, useful content, email and selective paid media may work together when the destination and follow-up are ready.",
      },
      {
        question: "How should a small business measure marketing?",
        answer:
          "Measure qualified enquiries, booked consultations or sales where possible. Track channel reporting separately and acknowledge attribution limits when a customer moves across channels.",
      },
      {
        question: "Should a small business use social media?",
        answer:
          "Use social media when it reaches a relevant audience and the business can sustain useful content and response. A channel with no capacity or clear role may create activity without a commercial outcome.",
      },
    ],
    sources: [
      source(
        "Google Analytics 4 documentation",
        "https://developers.google.com/analytics/devguides/collection/ga4",
      ),
      source(
        "Google Ads Help",
        "https://support.google.com/google-ads/answer/6123875",
      ),
      source("Meta Business Help", "https://www.facebook.com/business/help"),
    ],
    relatedServiceLinks: [
      service("Digital Marketing", "/services/digital-marketing"),
      service("SEO Services", "/services/seo-services"),
    ],
    relatedArticleLinks: [
      {
        title: "Technical SEO Checklist for Business Websites",
        href: "/blog/technical-seo-checklist-for-business-websites",
      },
    ],
    cta: {
      heading: "Building a small-business marketing plan?",
      text: "Choose channels around the customer journey, lead quality and response capacity.",
      href: "/contact",
      label: "Discuss digital marketing",
    },
  },
  {
    slug: "how-ui-ux-design-improves-website-conversions",
    categoryId: "design-branding",
    category: "Design & Branding",
    title: "How UI/UX Design Improves Website Conversions",
    excerpt:
      "How clear journeys, accessible interactions and focused feedback reduce friction and support stronger website conversions.",
    author: "Baizron Technology",
    tags: ["UI/UX", "website conversions", "conversion design"],
    searchTerms: [
      "how UI UX design improves website conversions",
      "UI UX conversion optimization",
      "website conversion design",
    ],
    visual: "design",
    status: "draft",
    keyTakeaways: [
      "Conversion begins with task clarity.",
      "Reduce unnecessary choices and form friction.",
      "Test behavior, not only visual preference.",
    ],
    sections: [
      {
        heading: "Conversion is a task-completion outcome",
        paragraphs: [
          "A conversion occurs when a person completes a useful action: requesting a quote, booking a consultation or purchasing a product. UI/UX design improves that outcome by making the task understandable, reducing uncertainty and supporting a clear next step.",
          "A page may look polished but still hide the primary action, use ambiguous labels or ask for too much information. A conversion-focused review should ask what the person knows, what they fear, what they need to compare and which action is appropriate now.",
        ],
      },
      {
        heading: "Reduce friction at the decision points",
        paragraphs: [
          "Use descriptive labels, predictable navigation and one primary action per section. Group related information, explain eligibility or scope and make form requirements clear. A person should not need to guess whether “Submit” sends a quote request, starts a purchase or opens a chat.",
          "For a hypothetical service enquiry, the page may explain the service, show what is included, ask only for the information needed to respond and offer a clear next step. The form should preserve entered data after a recoverable error.",
        ],
      },
      {
        heading: "Design for accessibility and confidence",
        paragraphs: [
          "Visible focus, keyboard operation, sufficient contrast and meaningful labels support people using different devices and assistive tools. Do not communicate required fields, errors or success through color alone.",
          "Feedback should explain what happened and what to do next. Confirm success only after the underlying action succeeds. A calm, accurate interface builds confidence more effectively than aggressive urgency or decorative motion.",
        ],
      },
      {
        heading: "Test behavior and improve the limiting step",
        paragraphs: [
          "Review representative journeys with users or team members who understand the task. Observe where they hesitate, misread a label or abandon the form. Compare the result with the current baseline and prioritize the highest-friction step.",
          "Conversion improvement is iterative. A button color may be less important than a missing explanation, unclear scope or form field that asks for information the business does not need. Improve the task first, then test visual variations.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does UI/UX design directly improve conversions?",
        answer:
          "It can improve conversion by reducing confusion and friction, but it does not guarantee an outcome. Offer clarity, audience fit, trust, page speed and response capacity also matter.",
      },
      {
        question: "What should I test first?",
        answer:
          "Test the highest-friction step: unclear value, missing scope, navigation confusion, form friction or an ambiguous next action. Use representative tasks rather than visual preference alone.",
      },
      {
        question: "Is accessibility part of conversion optimization?",
        answer:
          "Yes. Keyboard operation, focus visibility, contrast and clear labels support more people and reduce avoidable errors.",
      },
    ],
    sources: [
      source(
        "W3C WCAG 2.2 quick reference",
        "https://www.w3.org/WAI/WCAG22/quickref/",
      ),
      source(
        "Nielsen Norman usability heuristics",
        "https://www.nngroup.com/articles/ten-usability-heuristics/",
      ),
      source("web.dev Learn Design", "https://web.dev/learn/design"),
    ],
    relatedServiceLinks: [
      service("UI/UX Design", "/services/ui-ux-design"),
      service(
        "Custom Website Development",
        "/services/custom-website-development",
      ),
    ],
    relatedArticleLinks: [
      {
        title: "Brand Identity vs Logo Design",
        href: "/blog/brand-identity-vs-logo-design",
      },
    ],
    cta: {
      heading: "Where is your website journey losing people?",
      text: "Review the task, page hierarchy, form friction and feedback before changing visual styles.",
      href: "/contact",
      label: "Discuss UI/UX improvement",
    },
  },
  {
    slug: "brand-identity-vs-logo-design",
    categoryId: "design-branding",
    category: "Design & Branding",
    title: "Brand Identity vs Logo Design",
    excerpt:
      "Understand the difference between a logo, a visual identity and a complete brand system—and when each is enough.",
    author: "Baizron Technology",
    tags: ["brand identity", "logo design", "branding"],
    searchTerms: [
      "brand identity vs logo design",
      "difference between brand identity and logo",
      "logo vs brand identity",
    ],
    visual: "design",
    status: "draft",
    keyTakeaways: [
      "A logo is one recognizable asset.",
      "Brand identity is the wider visual system.",
      "Branding includes behavior, voice and customer experience.",
    ],
    sections: [
      {
        heading: "A logo is a mark, not the whole brand",
        paragraphs: [
          "A logo is a designed symbol, wordmark or combination mark that identifies a business. It may be the most visible brand asset, but it does not explain the company’s tone, service behavior, typography, color system or use across channels.",
          "A logo project usually delivers the mark and selected file formats. A brand identity project defines how the mark works with typography, color, imagery, layout, iconography and usage rules.",
        ],
      },
      {
        heading: "Brand identity is a coordinated visual system",
        paragraphs: [
          "A visual identity gives recurring touchpoints a coherent look and feel. It should define primary and secondary colors, type hierarchy, logo use, image direction, spacing, patterns and digital/application patterns. The system is useful when it can be applied by a team without every asset becoming a new design decision.",
          "A hypothetical technology firm may have a strong mark but inconsistent colors, typography and illustration across proposals, website and social posts. A brand identity system creates practical rules so these assets remain recognizable and legible.",
        ],
      },
      {
        heading: "Branding includes behavior and perception",
        paragraphs: [
          "Branding is the ongoing process of shaping how a business is perceived. It includes the visual identity, written voice, service behavior, product experience, promises and the consistency of customer interactions.",
          "A new logo cannot fix unclear positioning or a poor customer experience. A complete brand project should begin with the business, audience, offer and channels. Visual design then expresses agreed meaning rather than inventing a personality from decoration.",
        ],
      },
      {
        heading: "Choose the right scope",
        paragraphs: [
          "Choose a logo project when the business has a clear offer and needs a recognizable mark, but the wider system is already stable. Choose a brand identity project when the mark, typography, color, imagery and usage rules need to work together across recurring channels.",
          "Choose a broader branding engagement when positioning, audience, voice, service promise and visual expression require coordinated decisions. The scope should follow the real problem, not a package name.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is brand identity the same as a logo?",
        answer:
          "No. A logo is one asset. Brand identity is the wider visual system that includes typography, color, imagery, layout, usage rules and application patterns.",
      },
      {
        question: "Can a logo create a brand?",
        answer:
          "A logo can make a business recognizable, but a brand also includes positioning, behavior, voice, customer experience and consistent delivery.",
      },
      {
        question: "When should a business redesign its logo?",
        answer:
          "Consider redesign when the mark no longer reflects the offer, does not work across required channels or creates confusion. A refresh may be enough when the core idea remains useful.",
      },
    ],
    sources: [
      source(
        "W3C WCAG 2.2 quick reference",
        "https://www.w3.org/WAI/WCAG22/quickref/",
      ),
      source(
        "Google Material Design",
        "https://m3.material.io/foundations/content-design/overview",
      ),
    ],
    relatedServiceLinks: [
      service("Graphic Design & Branding", "/services/graphic-design-branding"),
      service("UI/UX Design", "/services/ui-ux-design"),
    ],
    relatedArticleLinks: [
      {
        title: "How UI/UX Design Improves Website Conversions",
        href: "/blog/how-ui-ux-design-improves-website-conversions",
      },
    ],
    cta: {
      heading: "Need a logo or a complete brand identity?",
      text: "Define the real problem, channels and recurring assets before choosing the scope.",
      href: "/contact",
      label: "Discuss brand design",
    },
  },
];

const depthBySlug: Readonly<
  Record<string, readonly { heading: string; paragraphs: readonly string[] }[]>
> = {
  "how-ai-automation-can-help-small-businesses": [
    {
      heading: "A practical implementation sequence",
      paragraphs: [
        "First, choose one process that happens often and has a clear output. Write the current steps with the person who performs the work. Record every handoff, copied field, approval and exception. Then identify the smallest step where language understanding or classification adds value. A rules-based form or simple integration may be the better solution if the task is fully deterministic.",
        "Second, define the boundary. Decide what the system may read, what it may write and what must remain under human approval. Create a test set from normal, incomplete and unusual cases. Run the pilot against the manual baseline, then compare time, correction effort, escalation and customer clarity. Expand only when the responsible owner can explain the system and recover from an error.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "The most common mistake is starting with a broad chatbot instead of a bounded process. A chatbot can answer a question, but it does not automatically route work, validate data or update a system. Separate the conversation interface from the workflow and give each action a clear owner.",
        "Another mistake is measuring only time saved. A faster draft that requires more correction may increase work. Track completeness, rework, exception rate and recovery. A third mistake is granting broad permissions for convenience. Use the least privilege required, keep consequential actions behind approval and log the information needed to diagnose a failure.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "Before approving a pilot, confirm that the process is frequent, the input is available, the output can be checked and a person owns exceptions. Confirm the data may be used, the tools have suitable access, the expected behavior is testable and the business can respond when the system fails. If any answer is no, narrow the scope or choose a deterministic solution.",
        "AI automation cannot guarantee correct interpretation, and a model may produce confident but unsupported text. It can also create a new operational dependency. A responsible implementation includes validation, fallback, review and a stop path. The hypothetical examples in this article illustrate workflow design; they are not evidence of a particular client result.",
      ],
    },
  ],
  "how-to-integrate-ai-into-existing-business-systems": [
    {
      heading: "Step-by-step integration pattern",
      paragraphs: [
        "Begin by drawing the current flow: user, application, system of record, API, approved data and expected output. Mark the exact point where AI adds value. For a retrieval workflow, the model may summarize approved records but should not edit the source. For an action workflow, the application should validate a structured request before the AI capability is called.",
        "Then define the contract. Specify required inputs, output schema, allowed tools, permission scope, timeout, retry behavior and fallback. Implement application-side validation rather than trusting model output. Add review for consequential actions. Test normal cases first, then incomplete records, conflicting data, denied permissions, unavailable tools and malformed responses.",
      ],
    },
    {
      heading: "Common integration mistakes",
      paragraphs: [
        "A frequent mistake is giving the model direct access to a database or administrative API because it simplifies the prototype. Direct access expands the blast radius of an error. Put application logic, permissions and validation between the model and the system of record.",
        "Another mistake is treating retrieved text as verified truth. Retrieval can find relevant material, but the workflow must identify the source, date and authority. A model should not infer a current customer status from an outdated document. A third mistake is hiding failures behind a generic success message; return an explicit error, queue or human handoff.",
      ],
    },
    {
      heading: "Implementation checklist and limitations",
      paragraphs: [
        "Confirm the API or integration method, authentication, rate limits, data residency, retention, source authority and role-based access. Confirm observability: which source was used, which tool was called, whether the output was accepted and where a reviewer intervened. Keep logs useful without storing unnecessary sensitive data.",
        "An integration can improve a task but cannot make an unreliable source reliable. Model behavior may vary, APIs can fail and a retrieval result can be incomplete. Production readiness requires testing, operational ownership and clear limits. The internal knowledge example in this article is hypothetical and is not a client case study.",
      ],
    },
  ],
  "custom-website-vs-website-builder": [
    {
      heading: "A comparison table for the decision",
      paragraphs: [
        "A builder usually wins on setup speed, managed hosting and standard templates. A custom build usually wins on unique workflows, exact content models, specialized integrations and fine-grained control. The builder may be less expensive initially, but platform limits can create workarounds. A custom build may cost more initially, but avoid a workaround that becomes the product.",
        "For SEO, both options can produce crawlable, useful pages. A builder may limit URL behavior, redirects, schema or template control. A custom build can implement precise structure, but a developer must still follow canonical, rendering and content-quality practices. For accessibility, both require deliberate implementation; the platform does not automatically make a template accessible.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is choosing a builder solely because it appears inexpensive, then adding several paid extensions that duplicate the required workflow. Inventory the required pages, forms, integrations, roles and recurring updates before comparing cost.",
        "Another mistake is commissioning custom development for a standard brochure site with no unique requirement. The extra control may create maintenance without a commercial benefit. A third mistake is assuming the builder is fully owned. Review export rights, hosting dependency, subscription terms and the effort required to move content.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "List the next two years of likely changes: new services, enquiry fields, CRM routing, multilingual content, reporting, accessibility and content ownership. For each requirement, ask whether a builder supports it natively, through an approved integration or only through a workaround. Compare setup, ongoing subscription, support, export and change cost.",
        "No platform is universally better. A builder can be the right choice for a standard, quickly changing marketing site; custom development can be right for a core commercial system. The hypothetical consultant and B2B examples illustrate this trade-off and are not client experiences.",
      ],
    },
  ],
  "custom-web-application-development-business-guide": [
    {
      heading: "A phased delivery plan",
      paragraphs: [
        "Start with discovery: observe the current task, users, roles, inputs, outputs, system of record and exceptions. Create a current-state workflow and a target-state workflow. Define acceptance criteria in terms of a completed task, not a screen. A customer portal should allow a user to complete a defined action; an operations dashboard should support an agreed decision.",
        "Next, prototype the riskiest workflow. Validate permissions, data shape and integration behavior before building every screen. Build a thin vertical slice that reaches the system of record and shows an end-to-end result. Then expand the application in modules, with tests and operational review at each stage.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is beginning with a visual design before the workflow is clear. A polished interface cannot compensate for unclear roles or conflicting data ownership. Define the task and system of record first.",
        "Another mistake is treating integrations as a later technical detail. APIs, authentication, rate limits, data quality and error behavior affect scope and cost. A third mistake is accepting a demo as proof. Representative users should complete the task with incomplete data, denied permission, unavailable integrations and recovery paths.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "Confirm the business problem, responsible owner, user roles, required data, system of record, approval actions, integration constraints, security needs, support owner and measurable acceptance criteria. Confirm who owns source, deployment, secrets, backups, monitoring and dependency updates.",
        "Custom software adds long-term ownership. It can support a unique workflow, but it also requires maintenance and clear governance. A modular application may grow, but every new module should have a real user and operational owner. The operations-dashboard example is hypothetical, not a client case.",
      ],
    },
    {
      heading: "A minimum acceptance checklist",
      paragraphs: [
        "Before release, a representative user should complete the primary task with normal data, incomplete data and denied permission. The application should show the current system-of-record status, preserve entered information after a recoverable error and explain when an integration is unavailable. A person should be able to see which action changed a record and who approved it where relevant.",
        "The support owner should have a runbook for deployment, secrets, backups, monitoring, dependency updates and defect escalation. Acceptance should include a rollback or recovery decision. If the team cannot support the application after launch, the scope is not ready for production even if the demo works.",
      ],
    },
  ],
  "technical-seo-checklist-for-business-websites": [
    {
      heading: "A prioritized audit sequence",
      paragraphs: [
        "First, inventory important URLs and preferred hostname. Check HTTP responses, redirects, robots directives, canonical references and noindex. Then crawl the important routes and compare raw HTML with rendered content. Confirm that essential text and links appear without a user interaction.",
        "Next, review indexability and sitemap. A sitemap should contain eligible canonical URLs intended for discovery. Check duplicate variants, parameters, trailing slash, www/non-www and HTTP/HTTPS. Finally, review metadata, heading structure, internal links and mobile behavior. Prioritize issues that prevent discovery or make a critical page misleading.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is using robots.txt to hide duplicate pages. Robots can prevent crawling, but a blocked URL cannot reliably consolidate authority and may not show a canonical response to a crawler. Use canonical references and redirects where appropriate, and keep robots rules for crawl control.",
        "Another mistake is treating sitemap inclusion as indexing. A sitemap communicates URLs; it does not force indexing. A third mistake is checking only desktop rendering. Mobile layouts, zoom, keyboard access and text contrast can reveal a different experience. A fourth mistake is adding FAQ schema without useful visible FAQ content or current rich-result eligibility.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "For every important page, confirm preferred URL, 200 response, crawlability, rendered content, canonical, metadata, heading hierarchy, internal links, mobile behavior and analytics. Confirm that the sitemap contains only eligible canonical URLs and that redirects lead to an equivalent destination.",
        "Technical SEO cannot guarantee rankings or indexing. It improves the conditions for discovery and interpretation, but relevance, content quality, competition, links and external factors still matter. Search Console and Bing Webmaster Tools can provide observed data when owner access exists; missing access should remain a limitation.",
      ],
    },
    {
      heading: "A release-day verification checklist",
      paragraphs: [
        "After a release, test the critical URLs in the raw response and rendered browser. Confirm 200/redirect/404 behavior, canonical, robots directives, metadata, sitemap entries and important internal links. Check mobile layout, keyboard navigation and form errors. Compare the live result with the intended release diff.",
        "Record the observed status and evidence. If a critical URL is missing, a canonical points to the wrong topic or a noindex directive appears unexpectedly, stop the release or use the approved rollback. A checklist is useful only when it produces a clear owner and a decision.",
      ],
    },
  ],
  "digital-marketing-strategies-for-small-businesses": [
    {
      heading: "A channel-selection framework",
      paragraphs: [
        "Map the customer journey from discovery to comparison, enquiry and follow-up. At each stage, identify the question, objection and next useful action. Organic search may support high-intent questions; useful content may support comparison; email may support follow-up; paid media may test a specific offer.",
        "Choose a channel only when the business can create the required message, destination and response. A channel with no owner or response capacity can create activity without a commercial outcome. Start with one primary acquisition channel, one useful nurture or follow-up path and one measurement event.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is sending paid traffic to a general homepage. The landing page should match the offer, audience and question. Define the promised result, scope, proof and next step.",
        "Another mistake is measuring clicks without qualified enquiries. Track the conversion event and review lead quality where a CRM or response record exists. A third mistake is publishing content with no service-page link. Informational content should help a reader decide and lead to the most relevant commercial page.",
        "A fourth mistake is copying the same message across channels. Adapt the format and level of detail to the channel, but keep the offer and factual claims consistent.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "Confirm the audience, offer, commercial objective, response capacity, destination, conversion event, reporting access and review cadence. Confirm that the website can explain the offer, the form is usable and the team can respond. Define a stop rule for a channel that does not produce useful enquiries.",
        "Marketing results depend on offer, competition, audience, budget, seasonality and external factors. A small business should not assume attribution across channels or invent a return. The hypothetical local service example illustrates a journey; it is not evidence of a client result.",
      ],
    },
  ],
  "how-ui-ux-design-improves-website-conversions": [
    {
      heading: "A conversion-focused UX review",
      paragraphs: [
        "Start with the visitor’s task and current knowledge. Ask what they need to understand, compare and trust before acting. Review the page in the same order a visitor sees it. The primary action should be visible, descriptive and appropriate to the stage.",
        "Then inspect friction: ambiguous labels, competing actions, excessive form fields, missing scope, unclear pricing or eligibility, weak feedback and inaccessible controls. Observe a representative person completing the task. Record hesitation and errors rather than asking only whether the design looks good.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is optimizing a button color before clarifying the offer. A better label or explanation may remove more uncertainty than a visual variation.",
        "Another mistake is hiding required information or errors behind color. Use text, icons and clear programmatic labels. A third mistake is using aggressive urgency or decorative motion. These can undermine trust and accessibility. A fourth mistake is confirming success before the underlying action has completed.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "Confirm the primary task, audience, action label, required information, eligibility, scope, feedback, error recovery, keyboard path, focus visibility, contrast and mobile behavior. Confirm that the form preserves entered data after a recoverable error and that success is shown only after the action succeeds.",
        "UI/UX design can reduce confusion and friction, but it cannot guarantee conversion. Offer fit, trust, price, response capacity, page speed and external competition also matter. The hypothetical service-enquiry example is illustrative, not a client result.",
      ],
    },
    {
      heading: "A test plan for a conversion journey",
      paragraphs: [
        "Write the task before testing: for example, a visitor must understand the service, choose the relevant enquiry type and submit complete details. Ask representative users to complete that task without a script. Observe where they hesitate, misread labels or use an unexpected navigation path.",
        "Record task completion, errors, recovery and confidence. Compare the result with the current baseline. Change one high-friction element at a time and retest. A visual preference poll is not a substitute for observing a real task.",
      ],
    },
  ],
  "brand-identity-vs-logo-design": [
    {
      heading: "A practical scope comparison",
      paragraphs: [
        "A logo project usually focuses on a mark or wordmark, selected variations and core file formats. A brand identity project adds a coordinated system: typography, color, imagery, layout, iconography, logo usage, digital patterns and practical guidelines.",
        "A broader branding engagement also examines positioning, audience, offer, voice, customer experience and the promise a business makes. Visual decisions should express those choices. If the business is already clear but the mark is outdated, a logo refresh may be enough. If recurring channels feel inconsistent, identity work is likely.",
      ],
    },
    {
      heading: "Common mistakes and solutions",
      paragraphs: [
        "A common mistake is asking for a logo when the real problem is unclear positioning. A new mark cannot make a confusing offer clear. Define the audience, offer and differentiators before visual exploration.",
        "Another mistake is creating a full identity without a practical usage plan. The system should cover the channels and assets the business actually uses. A third mistake is treating every application as a new artwork. Reusable patterns and clear rules reduce inconsistency.",
      ],
    },
    {
      heading: "Decision checklist and limitations",
      paragraphs: [
        "Confirm the business offer, audience, channels, recurring assets, existing brand equity, required file formats, accessibility, usage rules and ownership. Confirm whether the current mark is still useful. Decide whether the problem is one mark, a wider visual system or positioning and behavior.",
        "A brand identity cannot guarantee recognition or trust. It can make a business easier to recognize and apply consistently, but customer experience and delivery still determine perception. The hypothetical technology-firm example illustrates inconsistency; it is not a client case.",
      ],
    },
    {
      heading: "A practical handoff checklist",
      paragraphs: [
        "The final identity should include the approved mark or wordmark, core file formats, clear-space and minimum-size guidance, color values, typography, imagery direction and recurring application patterns. A usage guide should explain what not to do, not only what to do.",
        "The team should know who owns the source files, which formats are approved for web/print and how a new asset is reviewed. A brand system is useful only when it can be applied consistently without requiring every team member to interpret a vague moodboard.",
      ],
    },
  ],
};

export const authorityArticles: readonly InsightArticle[] =
  rawAuthorityArticles.map((article) => ({
    ...article,
    sections: [...article.sections, ...(depthBySlug[article.slug] ?? [])],
  }));
