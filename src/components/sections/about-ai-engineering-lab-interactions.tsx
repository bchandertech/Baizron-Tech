"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import styles from "./about-ai-engineering-lab.module.css";

export function AboutAiEngineeringLabInteractions({
  children,
}: {
  children: ReactNode;
}) {
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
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
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updateVisibility();
    updateMotionPreference();
    document.addEventListener("visibilitychange", updateVisibility);
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  const paused = !inView || !visible || prefersReducedMotion;

  return (
    <div
      ref={rootRef}
      className={`${styles.lab}${paused ? ` ${styles.paused}` : ""}`}
      onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
        if (
          event.pointerType !== "mouse" ||
          window.innerWidth < 1024 ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
        event.currentTarget.style.setProperty("--lab-x", `${x}px`);
        event.currentTarget.style.setProperty("--lab-y", `${y}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--lab-x", "0px");
        event.currentTarget.style.setProperty("--lab-y", "0px");
      }}
    >
      {children}
    </div>
  );
}
