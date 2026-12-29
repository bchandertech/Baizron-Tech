"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./services-page.module.css";

const serviceNav = [
  { id: "ai-engineering", label: "AI Engineering & Automation" },
  { id: "web-development", label: "Web & Application Development" },
  { id: "seo-marketing", label: "SEO & Digital Marketing" },
  { id: "design-branding", label: "Design & Branding" },
  { id: "maintenance-support", label: "Maintenance & Support" },
] as const;

type ServiceNavId = (typeof serviceNav)[number]["id"];

function isServiceNavId(id: string): id is ServiceNavId {
  return serviceNav.some((item) => item.id === id);
}

export function ServicesCategoryNav() {
  const [activeSection, setActiveSection] = useState<ServiceNavId>(
    serviceNav[0].id,
  );
  const categoryInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = serviceNav
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const visibleId = visible?.target.id;
        if (visibleId && isServiceNavId(visibleId)) {
          setActiveSection(visibleId);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = categoryInnerRef.current;
    const activeTab = container?.querySelector<HTMLAnchorElement>(
      `a[href="#${activeSection}"]`,
    );
    if (!container || !activeTab) return;

    const containerBounds = container.getBoundingClientRect();
    const tabBounds = activeTab.getBoundingClientRect();
    if (tabBounds.left < containerBounds.left) {
      container.scrollBy({
        left: tabBounds.left - containerBounds.left,
        behavior: "smooth",
      });
    } else if (tabBounds.right > containerBounds.right) {
      container.scrollBy({
        left: tabBounds.right - containerBounds.right,
        behavior: "smooth",
      });
    }
  }, [activeSection]);

  return (
    <nav className={styles.categoryNav} aria-label="Services categories">
      <div className={styles.categoryInner} ref={categoryInnerRef}>
        {serviceNav.map((item) => (
          <a
            className={
              activeSection === item.id ? styles.categoryActive : undefined
            }
            href={`#${item.id}`}
            key={item.id}
            onClick={() => setActiveSection(item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
