"use client";

import { useEffect, useState } from "react";
import styles from "./hero-banner.module.css";

export function HeroBannerInteractions() {
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isAnimationPaused = isPaused || !isInView || prefersReducedMotion;

  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-home-hero]");
    if (section) {
      section.classList.toggle(styles.heroPaused, isAnimationPaused);
    }
  }, [isAnimationPaused]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setPrefersReducedMotion(mediaQuery.matches);

    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);

    return () => mediaQuery.removeEventListener("change", syncReducedMotion);
  }, []);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-home-hero]");
    if (!section || typeof window.IntersectionObserver !== "function") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      aria-label={
        prefersReducedMotion
          ? "Automatic motion disabled"
          : isPaused
            ? "Play Hero animation"
            : "Pause Hero animation"
      }
      className={styles.pauseControl}
      disabled={prefersReducedMotion}
      onClick={() => setIsPaused((paused) => !paused)}
      type="button"
    >
      {prefersReducedMotion ? (
        <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
          <circle
            cx="10"
            cy="10"
            r="7"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 13.5 13.5 6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ) : isPaused ? (
        <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6.5 4.5 15 10l-8.5 5.5v-11Z" />
        </svg>
      ) : (
        <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
          <rect height="11" rx="1" width="3" x="5" y="4.5" />
          <rect height="11" rx="1" width="3" x="12" y="4.5" />
        </svg>
      )}
    </button>
  );
}
