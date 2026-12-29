"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Code2,
  Palette,
  Search,
  Wrench,
} from "lucide-react";
import styles from "./site-shell.module.css";

export function HeaderScrollState({
  scrolledClassName,
}: {
  scrolledClassName: string;
}) {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header) return;

    const updateHeader = () => {
      const isScrolled = window.scrollY > 24;
      header.classList.toggle(scrolledClassName, isScrolled);
      header.style.setProperty(
        "--mobile-header-height",
        isScrolled ? "68px" : "72px",
      );
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [scrolledClassName]);

  return null;
}

export function MobileNavigationState() {
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>(
      `.${styles.mobileMenu}`,
    );
    if (!menu) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector<HTMLElement>("summary")?.focus();
      }
    };

    const closeOnNavigation = (event: Event) => {
      if (
        event.target instanceof Element &&
        event.target.closest(`.${styles.mobileNav} a`)
      ) {
        menu.open = false;
      }
    };

    const syncPageScroll = () => {
      if (menu.open) {
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        document.body.style.overscrollBehavior = "none";
      } else {
        document.documentElement.style.removeProperty("overflow");
        document.body.style.removeProperty("overflow");
        document.body.style.removeProperty("overscroll-behavior");
      }
    };

    menu.addEventListener("toggle", syncPageScroll);
    menu.addEventListener("click", closeOnNavigation);
    document.addEventListener("keydown", closeOnEscape);
    syncPageScroll();

    return () => {
      menu.removeEventListener("toggle", syncPageScroll);
      menu.removeEventListener("click", closeOnNavigation);
      document.removeEventListener("keydown", closeOnEscape);
      document.documentElement.style.removeProperty("overflow");
      document.body.style.removeProperty("overflow");
      document.body.style.removeProperty("overscroll-behavior");
    };
  }, []);

  return null;
}

export function ServicesMegaMenu({ active }: { active: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const closeOutside = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const openMenu = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setIsOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(() => setIsOpen(false), 120);
  };

  return (
    <div
      className={styles.servicesMenu}
      ref={menuRef}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        aria-controls="services-mega-menu"
        aria-expanded={isOpen}
        className={active ? styles.activeNav : undefined}
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        Services <ChevronDown aria-hidden="true" size={14} />
      </button>
      <div
        className={`${styles.servicesDropdown} ${
          isOpen ? styles.servicesDropdownOpen : ""
        }`}
        id="services-mega-menu"
      >
        <div className={styles.megaCategory}>
          <p>
            <Bot aria-hidden="true" size={15} /> AI Engineering &amp; Automation
          </p>
          <Link href="/services#ai-engineering">
            AI Integration &amp; API Development
          </Link>
          <Link href="/services#ai-engineering">AI Chatbot Development</Link>
          <Link href="/services#ai-engineering">AI Business Automation</Link>
          <Link href="/services#ai-engineering">
            AI Agent Development <span>Discovery</span>
          </Link>
        </div>
        <div className={styles.megaCategory}>
          <p>
            <Code2 aria-hidden="true" size={15} /> Web &amp; Application
            Development
          </p>
          <Link href="/services#web-development">
            Custom Website Development
          </Link>
          <Link href="/services#web-development">
            Web Application Development
          </Link>
          <Link href="/services#web-development">E-commerce Development</Link>
        </div>
        <div className={styles.megaCategory}>
          <p>
            <Search aria-hidden="true" size={15} /> SEO &amp; Digital Marketing
          </p>
          <Link href="/services#seo-marketing">Search Engine Optimization</Link>
          <Link href="/services#seo-marketing">Local SEO</Link>
          <Link href="/services#seo-marketing">
            AI Search Optimization (AEO &amp; GEO)
          </Link>
          <Link href="/services#seo-marketing">Digital Marketing</Link>
        </div>
        <div className={styles.megaCategory}>
          <p>
            <Palette aria-hidden="true" size={15} /> Design &amp; Branding
          </p>
          <Link href="/services#design-branding">UI/UX Design</Link>
          <Link href="/services#design-branding">
            Graphic Design &amp; Branding
          </Link>
        </div>
        <div className={styles.megaMaintenance}>
          <p>
            <Wrench aria-hidden="true" size={15} /> Maintenance &amp; Support
          </p>
          <Link href="/services#maintenance-support">
            Website Maintenance &amp; Support
          </Link>
          <Link href="/services#maintenance-support">
            AI Maintenance &amp; Support <span>Discovery</span>
          </Link>
        </div>
        <div className={styles.megaActions}>
          <Link href="/services" onClick={() => setIsOpen(false)}>
            Explore All Services <ArrowRight aria-hidden="true" size={15} />
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            Discuss Your Project <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function MobileServicesMenu() {
  const closeMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    const menu = event.currentTarget.closest("details");
    if (menu) menu.open = false;
  };

  return (
    <details className={styles.mobileServices}>
      <summary>
        Services <ChevronDown aria-hidden="true" size={14} />
      </summary>
      <div className={styles.mobileServiceLinks}>
        <Link href="/services" onClick={closeMenu}>
          Explore All Services
        </Link>
        <Link href="/services#ai-engineering" onClick={closeMenu}>
          AI Engineering &amp; Automation
        </Link>
        <Link href="/services#web-development" onClick={closeMenu}>
          Web &amp; Application Development
        </Link>
        <Link href="/services#seo-marketing" onClick={closeMenu}>
          SEO &amp; Digital Marketing
        </Link>
        <Link href="/services#design-branding" onClick={closeMenu}>
          Design &amp; Branding
        </Link>
        <Link href="/services#maintenance-support" onClick={closeMenu}>
          Maintenance &amp; Support
        </Link>
      </div>
    </details>
  );
}
