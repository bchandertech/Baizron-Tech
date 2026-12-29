"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import styles from "./about-intelligence-architecture.module.css";

export function AboutIntelligenceArchitectureInteractions({
  children,
}: {
  children: ReactNode;
}) {
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.08 },
    );
    observer.observe(root);

    const updateVisibility = () => setVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const paused = !inView || !visible;

  return (
    <div
      ref={rootRef}
      className={`${styles.visual}${paused ? ` ${styles.paused}` : ""}`}
      role="img"
      aria-label="Baizron intelligence architecture: AI engineering, software engineering, creative design, and digital growth connect to a three-layer core for intelligence, engineering, and digital experience."
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        if (
          event.pointerType !== "mouse" ||
          window.innerWidth < 1024 ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 5;
        event.currentTarget.style.setProperty("--parallax-x", `${x}px`);
        event.currentTarget.style.setProperty("--parallax-y", `${y}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--parallax-x", "0px");
        event.currentTarget.style.setProperty("--parallax-y", "0px");
      }}
    >
      {children}
    </div>
  );
}
