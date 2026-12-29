import type { InsightCategoryId } from "./insight-categories";

type InsightSection = Readonly<{
  heading: string;
  paragraphs: readonly string[];
}>;

type InsightArticleBase = Readonly<{
  slug: string;
  categoryId: InsightCategoryId;
  category: string;
  title: string;
  excerpt: string;
  socialImage?: string;
  author: "Baizron Technology";
  tags: readonly string[];
  searchTerms: readonly string[];
  visual: "agents" | "automation" | "web" | "seo" | "geo" | "design";
  featured?: boolean;
  sections: readonly InsightSection[];
}>;

export type DraftInsightArticle = InsightArticleBase &
  Readonly<{
    status: "draft";
    publishedAt?: never;
  }>;

export type PublishedInsightArticle = InsightArticleBase &
  Readonly<{
    status: "published";
    publishedAt: string;
  }>;

export type InsightArticle = DraftInsightArticle | PublishedInsightArticle;

export const insightArticles: readonly InsightArticle[] = [
  {
    slug: "rise-of-intelligent-business-systems",
    categoryId: "ai-automation",
    category: "AI Agents",
    title: "The Rise of Intelligent Business Systems",
    excerpt:
      "AI agents are moving software beyond isolated prompts. Here is a practical way to think about their role, boundaries and place in a dependable business system.",
    author: "Baizron Technology",
    tags: ["AI agents", "business systems", "human oversight"],
    searchTerms: ["intelligent systems", "agentic AI", "AI evolution"],
    visual: "agents",
    featured: true,
    status: "draft",
    sections: [
      {
        heading: "From a useful answer to a useful workflow",
        paragraphs: [
          "A conversational model can explain a process or draft a response. An AI agent adds a different capability: it can work through a defined sequence, use approved tools and return a result for the next step. That distinction matters, but it does not make an agent an independent colleague or a replacement for a well-designed process.",
          "The strongest business systems begin with a clear job. A team might need incoming requests grouped by intent, project documents checked for missing fields, or a first response prepared from approved guidance. These are bounded tasks with an identifiable input, an expected output and a person who can review the result.",
        ],
      },
      {
        heading: "Design the boundary before the agent",
        paragraphs: [
          "Before connecting a model to business software, write down what it may read, what it may change and what it must never do. Prefer the smallest set of permissions that can complete the task. Keep consequential actions—such as sending a commitment, changing a financial record or contacting a customer—behind an explicit approval step.",
          "A reliable design also defines what happens when the request is ambiguous, a tool is unavailable or the model cannot support its answer. The system should stop, explain the uncertainty and hand the work to a person rather than improvise a success-shaped response. Clear boundaries make both testing and accountability easier.",
        ],
      },
      {
        heading: "Treat context and tools as product design",
        paragraphs: [
          "Agents are only as useful as the information and actions made available to them. Provide focused, current reference material; describe each tool in plain language; validate its inputs; and return errors in a form the workflow can handle. Unstructured access to every document and application is not a shortcut to intelligence—it is a larger surface for mistakes.",
          "Keep the interface legible for the people responsible for the work. Show what the system received, which sources or tools it used, what it proposes to do next and where a reviewer can intervene. A short, inspectable trail is more valuable than an impressive but opaque demonstration.",
        ],
      },
      {
        heading: "Start with a measured, human-reviewed pilot",
        paragraphs: [
          "Choose a process that is repetitive enough to evaluate and low-risk enough to review. Establish a manual baseline, collect representative edge cases and agree on what counts as a correct result before implementation. During the pilot, compare the agent’s output with the expected work and record corrections, escalations and failure modes.",
          "Expand only when the workflow is understandable, useful to its owners and safe under its known limits. Intelligent business systems are not defined by how many tasks they automate. They are defined by how carefully they connect information, software and human judgment to make a real process easier to operate.",
        ],
      },
    ],
  },
  {
    slug: "designing-reliable-ai-automation",
    categoryId: "ai-automation",
    category: "AI Automation",
    title: "Designing AI Automation People Can Rely On",
    excerpt:
      "Good automation starts with a process people understand. Map the work, choose the right level of automation and make exceptions easy to handle.",
    author: "Baizron Technology",
    tags: ["AI automation", "workflow design", "human review"],
    searchTerms: ["business automation", "workflow", "process improvement"],
    visual: "automation",
    status: "draft",
    sections: [
      {
        heading: "Map the real process, not the ideal diagram",
        paragraphs: [
          "A request to automate a task often describes only its visible beginning and end. The important work sits in between: how staff interpret incomplete information, which systems they consult, what exceptions they recognize and when they ask someone else for help. Those decisions are part of the process, even when they are not written down.",
          "Walk through recent examples with the people who do the work. Record the inputs, handoffs, repeated actions, decision points and reasons a case gets delayed. Separate predictable rules from judgment calls. This turns a broad automation idea into a specific workflow that can be designed and reviewed.",
        ],
      },
      {
        heading: "Choose the lightest effective intervention",
        paragraphs: [
          "Not every bottleneck needs a generative model. A validated form, a rules-based routing step, a small integration or a clearer queue may solve the problem with less uncertainty. Use AI where language, classification or variation makes a meaningful difference, and keep deterministic requirements in ordinary code wherever possible.",
          "A useful first version can combine both. For example, software can check required fields and route a request, while a model drafts a short summary for a person to confirm. The user should know which parts are generated and should not need to trust an unverified interpretation as if it were a system fact.",
        ],
      },
      {
        heading: "Make exceptions and recovery first-class",
        paragraphs: [
          "Every automated workflow needs a path for missing data, conflicting information, service outages and uncertain outputs. Decide what should be retried, what should be queued for review and what should stop immediately. Preserve the original input so a person can recover the work without asking the customer to repeat it.",
          "Give people a clear way to correct an automation result. Corrections should be recorded as operational feedback, not silently converted into training data. A process owner can then identify recurring issues, update the rules or instructions and decide whether the automation remains appropriate.",
        ],
      },
      {
        heading: "Evaluate the outcome that matters",
        paragraphs: [
          "Measure the work the process is meant to improve: time spent on a defined step, completeness of handoffs, avoidable rework or the clarity of customer communication. Pair any efficiency measure with a quality check, and consider the extra effort needed to review or recover automated output.",
          "A pilot should have an owner, a limited scope and a review date. Compare it with the existing workflow using real, representative cases, including unusual ones. Expand when the outcome is consistently useful and the team can explain how the system behaves—not simply because the automation ran without an error.",
        ],
      },
    ],
  },
  {
    slug: "building-websites-that-can-change",
    categoryId: "web-software",
    category: "Software Engineering",
    title: "Building Websites That Can Change",
    excerpt:
      "A maintainable website is not just a polished launch. It is a product shaped around clear content, dependable foundations and change that stays manageable.",
    author: "Baizron Technology",
    tags: ["web development", "software engineering", "maintainability"],
    searchTerms: ["software", "website architecture", "Next.js", "engineering"],
    visual: "web",
    status: "draft",
    sections: [
      {
        heading: "Begin with the people and the content",
        paragraphs: [
          "A website is easier to build well when its purpose is concrete. Identify who needs to use it, what they are trying to understand or accomplish, and which information must remain accurate over time. Content structure, navigation and page hierarchy should answer those questions before implementation details take over.",
          "Treat content as part of the product, not material to pour into a finished layout. Reusable page patterns are valuable when they reflect genuinely repeated needs. A small set of purposeful components can make updates consistent without forcing every page into the same shape.",
        ],
      },
      {
        heading: "Keep architecture understandable",
        paragraphs: [
          "Choose tools that fit the project’s content, interaction and operational needs. A framework is not a substitute for a clear system. Keep route structure predictable, separate presentation from content where it helps, and make shared patterns easy for another developer to locate and change.",
          "Prefer a simple solution that leaves room for the next known requirement. Avoid building a flexible platform for hypothetical features, but do not hard-code repeated information across unrelated pages. The right level of reuse is the level that improves consistency without hiding what the page actually does.",
        ],
      },
      {
        heading: "Make quality part of delivery",
        paragraphs: [
          "Responsive behavior, keyboard access, semantic HTML, useful page titles and image alternatives belong in the implementation—not in a final polish queue. They are easier to maintain when built into the component and content patterns that teams already use.",
          "Performance also benefits from deliberate choices. Use appropriately sized visuals, load only the client-side code needed for interaction, and avoid effects that make the interface harder to read or operate. Validate the experience on the devices and connection conditions that matter to the audience.",
        ],
      },
      {
        heading: "Design for the next revision",
        paragraphs: [
          "A website continues to change after launch. People will revise service descriptions, add a new editorial section, update a contact flow or retire outdated information. Make those changes easy to locate, review and validate. Document non-obvious decisions near the code that depends on them.",
          "A maintainable product is not one that never needs work. It is one where a new contributor can understand the structure, identify the right place to make a change and see whether the result still works. That quality is built through small, consistent decisions throughout delivery.",
        ],
      },
    ],
  },
  {
    slug: "seo-foundations-for-useful-content",
    categoryId: "seo-geo",
    category: "SEO & Digital Growth",
    title: "SEO Foundations for Useful, Discoverable Content",
    excerpt:
      "Search visibility is strongest when technical clarity and genuinely helpful content reinforce one another. Start with the foundations readers and crawlers both need.",
    author: "Baizron Technology",
    tags: ["SEO", "technical SEO", "content strategy"],
    searchTerms: ["search optimization", "digital growth", "organic discovery"],
    visual: "seo",
    status: "draft",
    sections: [
      {
        heading: "Make the page understandable",
        paragraphs: [
          "Every important page should have a clear purpose that is visible in its title, main heading and opening content. Explain the subject in language your audience uses, then organize supporting detail into descriptive sections. A page that is easy for a person to understand is also easier for search systems to interpret.",
          "Use one meaningful page for each distinct user need rather than creating near-identical variations. When information changes, update the original page. Remove or redirect content that no longer has a useful purpose instead of leaving confusing duplicates behind.",
        ],
      },
      {
        heading: "Build a technically sound path",
        paragraphs: [
          "Search systems need to discover, render and understand the pages a site intends to make public. Keep navigation links crawlable, use stable URLs, provide accurate canonical references and include only eligible pages in the sitemap. A robots rule should not be used to solve a canonical or content-quality problem.",
          "Check that the experience works beyond a single desktop viewport. Essential text and links should remain available on mobile, forms should explain their requirements, and important content should not depend on an interaction that a crawler or assistive technology cannot operate.",
        ],
      },
      {
        heading: "Earn relevance with evidence and clarity",
        paragraphs: [
          "Useful content answers the reader’s actual question, shows how to apply the answer and makes the limits of its guidance clear. Use first-hand experience when it is real and relevant. Attribute external facts to trustworthy sources, verify them and revisit claims that may become outdated.",
          "Do not treat keywords as a substitute for expertise. Repeating a phrase, inventing a local page or making an unsupported performance promise can make a page less useful and less trustworthy. Write for a defined reader first; then make the topic and structure explicit.",
        ],
      },
      {
        heading: "Review the whole journey",
        paragraphs: [
          "A visit from search is only one step. Check whether the page helps a person choose what to do next, whether related information is easy to find and whether the destination matches the promise made in the result. Make calls to action clear and proportionate to the reader’s intent.",
          "Use search data as a way to find questions, technical problems and gaps in the experience—not as a score to chase in isolation. A thoughtful review combines indexability, useful content, site behavior and meaningful outcomes. Improve the part that is actually limiting the reader.",
        ],
      },
    ],
  },
  {
    slug: "geo-structure-for-ai-search",
    categoryId: "seo-geo",
    category: "SEO & Digital Growth",
    title: "GEO: Make Expertise Easier for AI Search to Understand",
    excerpt:
      "Generative Engine Optimization begins with clear, trustworthy source material. Structure your expertise so people and emerging answer systems can interpret it accurately.",
    author: "Baizron Technology",
    tags: ["GEO", "AEO", "AI search"],
    searchTerms: [
      "generative engine optimization",
      "answer engine optimization",
      "digital marketing",
      "search intelligence",
    ],
    visual: "geo",
    status: "draft",
    sections: [
      {
        heading: "Start with the source, not the acronym",
        paragraphs: [
          "Generative Engine Optimization is often discussed as a new channel, but the practical work starts with the information an organization publishes. If a service description is vague, claims are unsupported or important qualifications are missing, a new format cannot make that information dependable.",
          "Begin by identifying the questions customers ask and the evidence that can answer them. Describe what a service includes, who it is for, what it does not promise and how someone can take a sensible next step. This creates a useful source for readers regardless of which discovery interface they use.",
        ],
      },
      {
        heading: "Give every idea a clear structure",
        paragraphs: [
          "Use descriptive titles, direct introductions and headings that reflect the questions a section answers. Define specialized terms when they first appear. Keep related details together and distinguish a confirmed fact from an opinion, proposal or example.",
          "Structured data can clarify information already present on a page, but it is not a substitute for that information. Mark up only content that is visible and accurate, use the appropriate schema type and avoid properties that imply a rating, author credential or publication event that does not exist.",
        ],
      },
      {
        heading: "Support claims and maintain the record",
        paragraphs: [
          "A trustworthy answer needs more than a confident tone. Cite primary sources for external claims, identify the organization responsible for the material and make it possible for a reader to verify important details. Keep publication and revision dates accurate; do not use a refreshed timestamp to disguise content that has not materially changed.",
          "Maintain a simple editorial process for review, corrections and retirement. Assign an owner to content that depends on changing product, policy or technical details. When a statement is no longer supported, correct it clearly or remove it rather than allowing a misleading fragment to remain discoverable.",
        ],
      },
      {
        heading: "Measure what you can verify",
        paragraphs: [
          "AI-powered search experiences do not all expose the same reporting, and a mention in an answer is not a stable ranking position. Separate observable signals from estimates. Record the question, source, date and method when conducting manual reviews, and do not present a limited sample as a comprehensive market measurement.",
          "For a durable strategy, improve the parts under your control: accurate pages, accessible site structure, useful expertise and a clear customer journey. GEO is best approached as an extension of responsible search and content practice, not a promise of inclusion in every generated answer.",
        ],
      },
    ],
  },
  {
    slug: "ui-ux-design-for-digital-trust",
    categoryId: "design-branding",
    category: "Design & Branding",
    title: "UI/UX Design That Earns Digital Trust",
    excerpt:
      "Trust is built through the small moments of an interface: clear choices, respectful feedback, accessible patterns and a visual identity that stays consistent.",
    author: "Baizron Technology",
    tags: ["UI/UX design", "accessibility", "digital products"],
    searchTerms: ["user experience", "interface design", "brand design"],
    visual: "design",
    status: "draft",
    sections: [
      {
        heading: "Make the next step unmistakable",
        paragraphs: [
          "A polished interface can still leave people unsure what to do. Begin with the user’s goal and make the primary action easy to recognize. Use labels that describe the result, group related information and avoid presenting every option as equally important.",
          "Good visual hierarchy comes from more than larger type. Spacing, alignment, contrast and content order all help people understand how a page is organized. Apply those choices consistently so a person can learn the interface once and carry that understanding to the next screen.",
        ],
      },
      {
        heading: "Design for different ways of using the product",
        paragraphs: [
          "People navigate with touch, keyboards, screen readers and other assistive tools. Provide visible focus, meaningful control labels, sensible heading order and enough contrast for the text to remain legible. Do not communicate an error, selection or required state through color alone.",
          "Responsive design should preserve the task, not simply shrink the desktop composition. Reconsider the order of information, the size of touch targets and the amount of content shown at once. Check realistic small screens and zoom levels, not only a single emulator preset.",
        ],
      },
      {
        heading: "Make feedback calm and useful",
        paragraphs: [
          "When someone submits a form, changes a setting or encounters an error, the interface should explain what happened and what can happen next. Preserve the information they entered when a recoverable error occurs. Confirm success only after the underlying action has actually succeeded.",
          "Motion and visual effects should support orientation or communicate a meaningful change. Keep transitions brief, avoid sudden or repeated movement and respect reduced-motion preferences. A calmer interface is often easier to understand, especially when a task already requires careful attention.",
        ],
      },
      {
        heading: "Connect the brand to a dependable experience",
        paragraphs: [
          "A brand system gives a product a recognizable voice through color, typography, imagery and tone. Consistency does not mean every section needs the same composition. It means the interface’s variations still feel intentional and the visual language does not undermine the clarity of the content.",
          "Review designs with people who understand the product and with the people expected to use it. Treat feedback as a way to uncover unclear labels, missing states and mismatched expectations. When design and implementation share those decisions, the result is more cohesive—and easier to maintain after launch.",
        ],
      },
    ],
  },
];

export function getPublishedInsights(): PublishedInsightArticle[] {
  return insightArticles
    .filter(
      (article): article is PublishedInsightArticle =>
        article.status === "published",
    )
    .sort(
      (first, second) =>
        new Date(second.publishedAt).getTime() -
        new Date(first.publishedAt).getTime(),
    );
}

export function getVisibleInsights(includeDrafts: boolean): InsightArticle[] {
  return includeDrafts ? [...insightArticles] : getPublishedInsights();
}

export function getInsightBySlug(
  slug: string,
  includeDrafts: boolean,
): InsightArticle | undefined {
  return getVisibleInsights(includeDrafts).find(
    (article) => article.slug === slug,
  );
}

export function getInsightReadingMinutes(article: InsightArticle): number {
  const text = [
    article.title,
    article.excerpt,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");
  const words = text.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 220));
}
