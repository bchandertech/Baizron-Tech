import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import styles from "./site-shell.module.css";
import { HomeLink } from "./home-link";
import { SiteBrand } from "./site-brand";
import {
  HeaderScrollState,
  MobileNavigationState,
  MobileServicesMenu,
  ServicesMegaMenu,
} from "./site-header-interactions";

export function Header({
  activePage = "home",
}: {
  activePage?:
    "home" | "about" | "services" | "privacy" | "contact" | "blog" | "legal";
}) {
  const publicDemos = siteConfig.demoList.value;

  return (
    <header className={styles.header} data-site-header>
      <HeaderScrollState scrolledClassName={styles.headerScrolled} />
      <MobileNavigationState />
      <div className={styles.headerInner}>
        <SiteBrand />
        <nav aria-label="Primary navigation" className={styles.desktopNav}>
          <HomeLink
            aria-current={activePage === "home" ? "page" : undefined}
            className={activePage === "home" ? styles.activeNav : undefined}
          >
            Home
          </HomeLink>
          <Link
            aria-current={activePage === "about" ? "page" : undefined}
            className={activePage === "about" ? styles.activeNav : undefined}
            href="/about"
          >
            About Us
          </Link>
          <ServicesMegaMenu active={activePage === "services"} />
          {publicDemos.length > 0 && <Link href="/#work">Our Work</Link>}
          <Link
            aria-current={activePage === "blog" ? "page" : undefined}
            className={activePage === "blog" ? styles.activeNav : undefined}
            href="/blog"
          >
            Insights
          </Link>
          <Link
            aria-current={activePage === "contact" ? "page" : undefined}
            className={activePage === "contact" ? styles.activeNav : undefined}
            href="/contact"
          >
            Contact Us
          </Link>
        </nav>
        <Link className={styles.headerCta} href="/contact">
          Discuss Your Project <ArrowRight aria-hidden="true" size={16} />
        </Link>
        <details className={styles.mobileMenu}>
          <summary aria-label="Navigation menu">
            <span className={styles.menuBars} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </summary>
          <nav aria-label="Mobile navigation" className={styles.mobileNav}>
            <HomeLink>Home</HomeLink>
            <Link href="/about">About Us</Link>
            <MobileServicesMenu />
            {publicDemos.length > 0 && <Link href="/#work">Our Work</Link>}
            <Link href="/#faq">FAQs</Link>
            <Link href="/blog">Insights</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
