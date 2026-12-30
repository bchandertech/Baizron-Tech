"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { insightCategories } from "@/content/insight-categories";
import type { InsightCategoryId } from "@/content/insight-categories";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { InsightArtwork } from "@/components/sections/insight-artwork";
import styles from "./insights-page.module.css";

export type InsightCardData = Readonly<{
  slug: string;
  categoryId: InsightCategoryId;
  category: string;
  title: string;
  excerpt: string;
  tags: readonly string[];
  searchTerms: readonly string[];
  visual: "agents" | "automation" | "web" | "seo" | "geo" | "design";
  featured?: boolean;
  status: "draft" | "published";
  publishedAt?: string;
  readingMinutes: number;
}>;

type InsightsPageProps = {
  articles: readonly InsightCardData[];
  draftPreview: boolean;
};

const topicShortcuts = [
  { label: "AI Agents", query: "AI agents" },
  { label: "AI Automation", query: "AI automation" },
  { label: "GEO", query: "GEO" },
  { label: "Software Engineering", query: "software engineering" },
  { label: "Digital Growth", query: "digital growth" },
  { label: "Brand Design", query: "brand design" },
] as const;

function EditorialIntelligence() {
  const visualRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const motionTimeline = visual.querySelector("svg");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotion = (inView: boolean) => {
      const shouldAnimate = inView && !motionPreference.matches;
      setIsVisible(shouldAnimate);
      if (shouldAnimate) {
        motionTimeline?.unpauseAnimations();
      } else {
        motionTimeline?.pauseAnimations();
      }
    };
    const updateReducedMotion = () => {
      const bounds = visual.getBoundingClientRect();
      updateMotion(bounds.bottom > 0 && bounds.top < window.innerHeight);
    };

    const observer = new IntersectionObserver(
      ([entry]) => updateMotion(entry.isIntersecting),
      { threshold: 0.15 },
    );
    motionTimeline?.pauseAnimations();
    observer.observe(visual);
    motionPreference.addEventListener("change", updateReducedMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", updateReducedMotion);
      motionTimeline?.pauseAnimations();
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !visualRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
    visualRef.current.style.setProperty("--pointer-x", `${x.toFixed(1)}px`);
    visualRef.current.style.setProperty("--pointer-y", `${y.toFixed(1)}px`);
  };

  const resetPointer = () => {
    visualRef.current?.style.setProperty("--pointer-x", "0px");
    visualRef.current?.style.setProperty("--pointer-y", "0px");
  };

  return (
    <div
      aria-label="Three connected editorial panels for intelligence, engineering and search"
      className={styles.intelligence}
      data-active={isVisible ? "true" : "false"}
      onPointerLeave={resetPointer}
      onPointerMove={handlePointerMove}
      ref={visualRef}
      role="group"
    >
      <svg
        aria-hidden="true"
        className={styles.dataPaths}
        preserveAspectRatio="none"
        viewBox="0 0 700 480"
      >
        <path
          className={styles.dataPath}
          d="M205 149 C255 149 268 222 320 222"
        />
        <path
          className={styles.dataPath}
          d="M380 249 C432 249 450 328 495 328"
        />
        <path
          className={styles.dataPathAlt}
          d="M208 156 C310 346 398 348 497 333"
        />
        <circle className={styles.dataPulse} r="3">
          <animateMotion
            dur="8s"
            path="M205 149 C255 149 268 222 320 222"
            repeatCount="indefinite"
          />
        </circle>
        <circle className={styles.dataPulse} r="3">
          <animateMotion
            dur="9s"
            path="M380 249 C432 249 450 328 495 328"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <section
        className={`${styles.editorialPanel} ${styles.intelligencePanel}`}
      >
        <div className={styles.panelHeading}>
          <span>01 / INTELLIGENCE</span>
          <span className={styles.panelStatus} aria-hidden="true" />
        </div>
        <div className={styles.waveform} aria-hidden="true">
          <svg preserveAspectRatio="none" viewBox="0 0 260 96">
            <path d="M0 50 C18 50 20 24 38 24 S57 74 76 74 94 35 112 35 132 62 150 62 169 15 187 15 206 77 224 77 242 43 260 43" />
            <path d="M0 62 C18 62 20 43 38 43 S57 80 76 80 94 53 112 53 132 68 150 68 169 34 187 34 206 84 224 84 242 57 260 57" />
          </svg>
        </div>
        <h2>The AI Evolution</h2>
        <p>From models to intelligent agents.</p>
      </section>

      <section
        className={`${styles.editorialPanel} ${styles.engineeringPanel}`}
      >
        <div className={styles.panelHeading}>
          <span>02 / ENGINEERING</span>
          <span className={styles.panelStatus} aria-hidden="true" />
        </div>
        <div className={styles.codeArchitecture} aria-hidden="true">
          <div className={styles.codeLines}>
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className={styles.codeModules}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <h2>Software Engineering</h2>
        <p>Build the future.</p>
      </section>

      <section className={`${styles.editorialPanel} ${styles.searchPanel}`}>
        <div className={styles.panelHeading}>
          <span>03 / SEARCH INTELLIGENCE</span>
          <span className={styles.panelStatus} aria-hidden="true" />
        </div>
        <div className={styles.searchNetwork} aria-hidden="true">
          <span className={styles.networkCore} />
          <span />
          <span />
          <span />
          <span />
          <svg preserveAspectRatio="none" viewBox="0 0 220 86">
            <path d="M33 44 82 22l57 18 47-22m-104 4 23 45 34-27 47 21m-104-43-19 43" />
          </svg>
        </div>
        <h2>SEO • AEO • GEO</h2>
      </section>

      <div className={styles.systemFooter}>
        <span className={styles.liveMark} aria-hidden="true" />
        CONNECTED KNOWLEDGE SYSTEM
      </div>
    </div>
  );
}

function FeaturedInsight({
  article,
  draftPreview,
}: {
  article: InsightCardData;
  draftPreview: boolean;
}) {
  return (
    <section
      aria-labelledby="featured-heading"
      className={styles.featuredSection}
    >
      <div className={styles.featuredVisual}>
        <div className={styles.coverMasthead}>
          <span>BAIZRON INSIGHTS</span>
          <span>EDITORIAL FIELD NOTE</span>
        </div>
        <InsightArtwork
          id={`featured-${article.slug}`}
          title={article.title}
          visual={article.visual}
        />
        <div className={styles.coverCaption}>
          <span>{article.category}</span>
          <span>Ideas for what&apos;s next</span>
        </div>
      </div>
      <div className={styles.featuredCopy}>
        <p className={styles.eyebrow}>EDITOR&apos;S PICK</p>
        {draftPreview && article.status === "draft" && (
          <span className={styles.draftBadge}>DRAFT FOR REVIEW</span>
        )}
        <span className={styles.articleCategory}>{article.category}</span>
        <h2 id="featured-heading">{article.title}</h2>
        <p className={styles.featuredExcerpt}>{article.excerpt}</p>
        <div className={styles.articleMeta}>
          <span>
            <Clock3 aria-hidden="true" size={15} />
            {article.readingMinutes} min read
          </span>
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>
              {new Intl.DateTimeFormat("en", {
                dateStyle: "medium",
                timeZone: "UTC",
              }).format(new Date(`${article.publishedAt}T12:00:00Z`))}
            </time>
          ) : (
            <span>Publication date pending approval</span>
          )}
        </div>
        <Link className={styles.featuredLink} href={`/blog/${article.slug}`}>
          Explore Featured Insight
          <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </section>
  );
}

function InsightCard({
  article,
  draftPreview,
}: {
  article: InsightCardData;
  draftPreview: boolean;
}) {
  return (
    <article className={styles.articleCard}>
      <Link
        aria-label={`Read ${article.title}`}
        className={styles.cardVisualLink}
        href={`/blog/${article.slug}`}
        tabIndex={-1}
      >
        <InsightArtwork
          id={`card-${article.slug}`}
          title={article.title}
          visual={article.visual}
        />
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardEyebrow}>
          <span className={styles.articleCategory}>{article.category}</span>
          {draftPreview && article.status === "draft" && (
            <span className={styles.cardDraft}>DRAFT</span>
          )}
        </div>
        <h3>
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className={styles.cardExcerpt}>{article.excerpt}</p>
        <div className={styles.cardFooter}>
          <span>
            <Clock3 aria-hidden="true" size={14} />
            {article.readingMinutes} min read
          </span>
          <Link
            aria-label={`Read ${article.title}`}
            className={styles.cardArrow}
            href={`/blog/${article.slug}`}
          >
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function InsightsPage({
  articles,
  draftPreview,
}: InsightsPageProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<(typeof insightCategories)[number]["id"]>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasActiveFilter = query.trim().length > 0 || activeCategory !== "all";
  const featured = articles.find((article) => article.featured);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = articles.filter((article) => {
    if (activeCategory !== "all" && article.categoryId !== activeCategory) {
      return false;
    }
    if (!normalizedQuery) return true;

    const searchableText = [
      article.title,
      article.excerpt,
      article.category,
      ...article.tags,
      ...article.searchTerms,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
  const visibleArticles =
    hasActiveFilter || !featured
      ? matches
      : matches.filter((article) => article.slug !== featured.slug);

  const scrollToResults = () => {
    document.getElementById("insights-list")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToResults();
  };

  const handleCategoryKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex = currentIndex;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % insightCategories.length;
        break;
      case "ArrowLeft":
        nextIndex =
          (currentIndex - 1 + insightCategories.length) %
          insightCategories.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = insightCategories.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveCategory(insightCategories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const clearFilters = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <>
      <main id="insights-main">
        <section className={styles.hero} id="top">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Insights</span>
              </nav>
              <p className={styles.heroEyebrow}>BAIZRON INSIGHTS</p>
              {draftPreview && (
                <p className={styles.previewNote}>
                  LOCAL EDITORIAL PREVIEW <span>·</span> DRAFTS NOT PUBLISHED
                </p>
              )}
              <h1>
                Technology Insights for
                <br />
                {" "}
                <span>AI, Development, Search &amp; Design</span>
              </h1>
              <p className={styles.heroDescription}>
                Understand AI automation, web and app development, search,
                digital marketing and brand design through practical
                perspectives.
              </p>
              <form
                aria-label="Search technology insights"
                className={styles.searchForm}
                onSubmit={handleSearch}
                role="search"
              >
                <Search aria-hidden="true" size={19} />
                <label className={styles.srOnly} htmlFor="insight-search">
                  Search technology insights
                </label>
                <input
                  autoComplete="off"
                  id="insight-search"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search technology insights..."
                  type="search"
                  value={query}
                />
                {query && (
                  <button
                    aria-label="Clear search"
                    className={styles.clearSearch}
                    onClick={() => setQuery("")}
                    type="button"
                  >
                    <X aria-hidden="true" size={16} />
                  </button>
                )}
                <button className={styles.searchSubmit} type="submit">
                  Search
                </button>
              </form>
              <div
                aria-label="Popular topics"
                className={styles.topicShortcuts}
              >
                <span>Explore:</span>
                {topicShortcuts.map((topic) => (
                  <button
                    key={topic.label}
                    onClick={() => {
                      setActiveCategory("all");
                      setQuery(topic.query);
                      scrollToResults();
                    }}
                    type="button"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>
            <EditorialIntelligence />
          </div>
          <div className={styles.heroBottom}>
            <span>Technology. Perspective. Progress.</span>
            <a href="#insights-list">
              Discover Insights
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </section>

        <section
          aria-label="Insight categories"
          className={styles.categorySection}
        >
          <div
            aria-label="Insight categories"
            className={styles.categoryScroller}
            role="tablist"
          >
            {insightCategories.map((category, index) => (
              <button
                aria-controls="insight-results"
                aria-selected={activeCategory === category.id}
                className={
                  activeCategory === category.id
                    ? styles.categoryActive
                    : styles.categoryButton
                }
                id={`category-tab-${category.id}`}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(event) => handleCategoryKeyDown(event, index)}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                role="tab"
                tabIndex={activeCategory === category.id ? 0 : -1}
                type="button"
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {featured && (
          <div className={styles.editorialBody}>
            <FeaturedInsight article={featured} draftPreview={draftPreview} />
          </div>
        )}

        <section
          aria-labelledby="latest-heading"
          className={styles.latestSection}
          id="insights-list"
        >
          <div className={styles.latestHeader}>
            <div>
              <p className={styles.eyebrow}>EXPLORE OUR KNOWLEDGE HUB</p>
              <h2 id="latest-heading">Latest Insights.</h2>
              <p className={styles.latestDescription}>
                Use these insights to understand a technology decision,
                compare approaches and identify a practical next step.
              </p>
            </div>
            <p aria-live="polite" className={styles.resultCount}>
              {visibleArticles.length}{" "}
              {visibleArticles.length === 1 ? "insight" : "insights"}
            </p>
          </div>
          <div
            aria-labelledby={`category-tab-${activeCategory}`}
            className={styles.articleGrid}
            id="insight-results"
            role="tabpanel"
            tabIndex={0}
          >
            {visibleArticles.length > 0 ? (
              visibleArticles.map((article) => (
                <InsightCard
                  article={article}
                  draftPreview={draftPreview}
                  key={article.slug}
                />
              ))
            ) : (
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}>
                  <BookOpen aria-hidden="true" size={24} />
                </span>
                <h3>
                  {articles.length === 0
                    ? "Our first insights are taking shape."
                    : "No insights match this search."}
                </h3>
                <p>
                  {articles.length === 0
                    ? "Thoughtful perspectives are on the way. Check back soon."
                    : "Try a different topic or clear your filters to explore all insights."}
                </p>
                {hasActiveFilter && (
                  <button onClick={clearFilters} type="button">
                    Clear filters
                    <ArrowRight aria-hidden="true" size={15} />
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <section
        aria-labelledby="consultation-heading"
        className={styles.consultationWrap}
      >
        <div className={styles.consultationCta}>
          <div className={styles.consultationCopy}>
            <p className={styles.eyebrow}>LET&apos;S TALK</p>
            <h2 id="consultation-heading">
              Turn an idea into a clear next step.
            </h2>
            <p>
              Share what you&apos;re exploring and discuss a practical way
              forward with our team.
            </p>
          </div>
          <Link className={styles.consultationLink} href="/contact">
            Discuss your project
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
