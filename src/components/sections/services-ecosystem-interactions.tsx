"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ServicesEcosystemInteractions({
  className,
  ariaLabel,
  children,
}: {
  className: string;
  ariaLabel: string;
  children: ReactNode;
}) {
  const visualRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(visual);

    const motionPreference = window.matchMedia(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
    );
    const handlePointerMove = (event: PointerEvent) => {
      if (!motionPreference.matches) return;
      const bounds = visual.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        visual.style.setProperty("--parallax-x", "0px");
        visual.style.setProperty("--parallax-y", "0px");
        return;
      }
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      visual.style.setProperty("--parallax-x", `${x * 7}px`);
      visual.style.setProperty("--parallax-y", `${y * 7}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-label={ariaLabel}
      className={className}
      data-active={isVisible}
      ref={visualRef}
      role="img"
    >
      {children}
    </div>
  );
}
