export const insightCategories = [
  { id: "all", label: "All Insights" },
  { id: "ai-automation", label: "AI & Automation" },
  { id: "web-software", label: "Web & Software Development" },
  { id: "seo-geo", label: "SEO, GEO & Digital Marketing" },
  { id: "design-branding", label: "Design & Branding" },
  { id: "emerging-tech", label: "Emerging Technologies" },
] as const;

export type InsightCategoryId = Exclude<
  (typeof insightCategories)[number]["id"],
  "all"
>;
