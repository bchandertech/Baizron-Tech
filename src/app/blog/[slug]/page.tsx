import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import { Footer } from "@/components/layout/site-footer";
import { Header } from "@/components/layout/site-header";
import shellStyles from "@/components/layout/site-shell.module.css";
import { InsightArtwork } from "@/components/sections/insight-artwork";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";
import {
  getInsightBySlug,
  getInsightReadingMinutes,
  getVisibleInsights,
} from "@/content/insights";
import {
  isIndexableDeployment,
  isLocalPreview,
  siteIdentity,
} from "@/config/site";
import { defaultSocialImage } from "@/config/social-metadata";
import styles from "./article-page.module.css";

type InsightRouteProps = PageProps<"/blog/[slug]">;

export const dynamic = "force-static";

function includeDrafts() {
  return process.env.NODE_ENV === "development";
}

function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export function generateStaticParams() {
  const params = getVisibleInsights(includeDrafts()).map((article) => ({
    slug: article.slug,
  }));
  return params.length > 0 ? params : [{ slug: "__no-published-articles__" }];
}

export const dynamicParams = false;

export async function generateMetadata(
  { params }: InsightRouteProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug, includeDrafts());

  if (!article) {
    return {
      title: `Insight not found | ${siteIdentity.name}`,
      robots: { index: false, follow: false },
    };
  }

  const isPublishedArticle = article.status === "published";
  const isIndexableArticle = isPublishedArticle && isIndexableDeployment();
  const pageTitle = `${article.title} | Baizron Insights`;
  const inheritedOpenGraph = (await parent).openGraph;
  const socialImages = article.socialImage
    ? [{ url: article.socialImage, alt: article.title }]
    : (inheritedOpenGraph?.images ?? [defaultSocialImage]);

  return {
    title: isPublishedArticle ? pageTitle : `${article.title} | Draft preview`,
    description: article.excerpt,
    alternates: isIndexableArticle
      ? { canonical: `/blog/${article.slug}` }
      : undefined,
    openGraph: {
      title: pageTitle,
      description: article.excerpt,
      type: "article",
      siteName: siteIdentity.name,
      url: `/blog/${article.slug}`,
      images: socialImages,
      ...(isPublishedArticle
        ? {
            publishedTime: article.publishedAt,
            authors: [siteIdentity.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: article.excerpt,
      images: [article.socialImage ?? defaultSocialImage.url],
    },
    robots: {
      index: isIndexableArticle,
      follow: isIndexableArticle,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: InsightRouteProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug, includeDrafts());

  if (!article) notFound();

  const visibleArticles = getVisibleInsights(includeDrafts());
  const relatedArticles = visibleArticles
    .filter(
      (candidate) =>
        candidate.slug !== article.slug &&
        candidate.categoryId === article.categoryId,
    )
    .slice(0, 2);
  const isPublished = article.status === "published";
  const readingMinutes = getInsightReadingMinutes(article);
  const articleUrl = `https://baizron.com/blog/${article.slug}`;
  const articleSchema = isPublished
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${articleUrl}#article`,
            headline: article.title,
            description: article.excerpt,
            author: {
              "@type": "Organization",
              "@id": "https://baizron.com/#organization",
              name: article.author,
            },
            publisher: {
              "@id": "https://baizron.com/#organization",
            },
            datePublished: article.publishedAt,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${articleUrl}#webpage`,
              url: articleUrl,
            },
            isPartOf: {
              "@id": "https://baizron.com/#website",
            },
            inLanguage: "en",
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://baizron.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Insights",
                item: "https://baizron.com/blog",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article.title,
                item: articleUrl,
              },
            ],
          },
        ],
      }
    : null;

  return (
    <>
      <a className={shellStyles.skipLink} href="#article-main">
        Skip to content
      </a>
      <Header activePage="blog" />
      <main className={styles.main} id="article-main">
        <div className={styles.articleShell}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Insights</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.title}</span>
          </nav>

          <article className={styles.article}>
            <header className={styles.articleHeader}>
              <Link className={styles.backLink} href="/blog">
                <ArrowLeft aria-hidden="true" size={16} />
                All insights
              </Link>
              {article.status === "draft" && (
                <span className={styles.draftBadge}>
                  LOCAL PREVIEW · DRAFT FOR REVIEW
                </span>
              )}
              <p className={styles.category}>{article.category}</p>
              <h1>{article.title}</h1>
              <p className={styles.excerpt}>{article.excerpt}</p>
              <div className={styles.byline}>
                <span>By {article.author}</span>
                <span className={styles.bylineDivider} aria-hidden="true" />
                <span>
                  <Clock3 aria-hidden="true" size={15} />
                  {readingMinutes} min read
                </span>
                {isPublished ? (
                  <>
                    <span className={styles.bylineDivider} aria-hidden="true" />
                    <time dateTime={article.publishedAt}>
                      {formatPublishedDate(article.publishedAt)}
                    </time>
                  </>
                ) : (
                  <>
                    <span className={styles.bylineDivider} aria-hidden="true" />
                    <span>Publication date pending approval</span>
                  </>
                )}
              </div>
            </header>

            <figure className={styles.cover}>
              <InsightArtwork
                id={`article-${article.slug}`}
                title={article.title}
                visual={article.visual}
              />
              <figcaption>BAIZRON INSIGHTS / {article.category}</figcaption>
            </figure>

            <div className={styles.articleContent}>
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
              {article.keyTakeaways && (
                <section>
                  <h2>Key takeaways</h2>
                  <ul>
                    {article.keyTakeaways.map((takeaway) => (
                      <li key={takeaway}>{takeaway}</li>
                    ))}
                  </ul>
                </section>
              )}
              {article.faqs && (
                <section>
                  <h2>Frequently asked questions</h2>
                  {article.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3>{faq.question}</h3>
                      <p>{faq.answer}</p>
                    </div>
                  ))}
                </section>
              )}
              {article.sources && (
                <section>
                  <h2>Sources and further reading</h2>
                  <ul>
                    {article.sources.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {source.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {(article.relatedServiceLinks || article.relatedArticleLinks) && (
                <section>
                  <h2>Related services and articles</h2>
                  <ul>
                    {article.relatedServiceLinks?.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.title}</Link>
                      </li>
                    ))}
                    {article.relatedArticleLinks?.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.title}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {article.cta && (
                <aside className={styles.authorNote}>
                  <div>
                    <p>{article.cta.heading}</p>
                    <span>{article.cta.text}</span>
                    <Link href={article.cta.href}>{article.cta.label}</Link>
                  </div>
                </aside>
              )}
              <aside className={styles.authorNote}>
                <span className={styles.authorMark} aria-hidden="true">
                  B
                </span>
                <div>
                  <p>Baizron Technology</p>
                  <span>
                    Practical perspectives on technology, software and digital
                    growth.
                  </span>
                </div>
              </aside>
            </div>
          </article>

          {relatedArticles.length > 0 && (
            <aside aria-labelledby="related-heading" className={styles.related}>
              <div className={styles.relatedHeader}>
                <p className={styles.category}>CONTINUE EXPLORING</p>
                <h2 id="related-heading">Related insights</h2>
              </div>
              <div className={styles.relatedGrid}>
                {relatedArticles.map((related) => (
                  <Link
                    className={styles.relatedCard}
                    href={`/blog/${related.slug}`}
                    key={related.slug}
                  >
                    <span>{related.category}</span>
                    <strong>{related.title}</strong>
                    <span className={styles.relatedArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
        {articleSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
            }}
          />
        )}
      </main>
      <WhatsAppWidget localPreview={isLocalPreview()} />
      <Footer />
    </>
  );
}
