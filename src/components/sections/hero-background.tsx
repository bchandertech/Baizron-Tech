"use client";

import { useEffect, useRef, useState } from "react";
import {
  drawHeroIntelligenceFlow,
  type FlowQuality,
} from "./hero-intelligence-flow";
import styles from "./hero-background.module.css";

export function HeroBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const [canvasAvailable, setCanvasAvailable] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = host?.querySelector("canvas");
    const hero = host?.parentElement;
    const context = canvas?.getContext("2d");

    if (!host || !canvas || !hero) {
      return;
    }

    if (!context) {
      setCanvasAvailable(false);
      return;
    }

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let elapsed = 0;
    let lastFrameTime: number | null = null;
    let frameId = 0;
    let frameTimeoutId = 0;
    let disposed = false;
    let quality: FlowQuality = "desktop";
    let currentPointerX = 0;
    let currentPointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const canAnimate = () =>
      !disposed &&
      activeRef.current &&
      !document.hidden &&
      !reducedMotionRef.current;

    const draw = (deltaTime = 0) => {
      if (width <= 0 || height <= 0) {
        return;
      }

      const easing = 1 - Math.exp(-deltaTime * 3.8);
      currentPointerX += (targetPointerX - currentPointerX) * easing;
      currentPointerY += (targetPointerY - currentPointerY) * easing;

      drawHeroIntelligenceFlow(
        context,
        width,
        height,
        elapsed,
        currentPointerX * 14,
        currentPointerY * 12,
        quality,
      );
    };

    const animate = (time: number) => {
      frameId = 0;
      if (!canAnimate()) {
        lastFrameTime = null;
        draw();
        return;
      }

      const deltaTime =
        lastFrameTime === null
          ? 0
          : Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      elapsed += deltaTime;
      draw(deltaTime);
      scheduleFrame();
    };

    const scheduleFrame = () => {
      if (quality === "mobile") {
        frameTimeoutId = window.setTimeout(() => {
          frameTimeoutId = 0;
          if (canAnimate()) {
            frameId = window.requestAnimationFrame(animate);
          }
        }, 100);
        return;
      }

      frameId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (!canAnimate() || frameId !== 0 || frameTimeoutId !== 0) {
        return;
      }
      lastFrameTime = null;
      frameId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      if (frameTimeoutId !== 0) {
        window.clearTimeout(frameTimeoutId);
        frameTimeoutId = 0;
      }
      lastFrameTime = null;
      draw();
    };

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const syncMotionPreference = () => {
      reducedMotionRef.current = motionPreference.matches;
      if (motionPreference.matches) {
        stop();
      } else {
        start();
      }
    };
    syncMotionPreference();
    motionPreference.addEventListener("change", syncMotionPreference);

    const observer =
      typeof window.IntersectionObserver === "function"
        ? new IntersectionObserver(
            ([entry]) => {
              activeRef.current = entry.isIntersecting;
              if (entry.isIntersecting) {
                start();
              } else {
                stop();
              }
            },
            { rootMargin: "100px 0px", threshold: 0.05 },
          )
        : null;
    observer?.observe(hero);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const pointerPreference = window.matchMedia("(pointer: fine)");
    const supportsPointerParallax = pointerPreference.matches;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      const bounds = host.getBoundingClientRect();
      targetPointerX = Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
      );
      targetPointerY = Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
      );
    };
    const onPointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    if (supportsPointerParallax) {
      hero.addEventListener("pointermove", onPointerMove, { passive: true });
      hero.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;

      const viewportQuality: FlowQuality =
        width >= 1181 ? "desktop" : width >= 768 ? "tablet" : "mobile";
      const lowPower =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency > 0 &&
        navigator.hardwareConcurrency <= 4;
      quality =
        lowPower && viewportQuality === "desktop"
          ? "tablet"
          : lowPower && viewportQuality === "tablet"
            ? "mobile"
            : viewportQuality;

      pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        quality === "mobile" ? 1 : 2,
      );
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();

      if (canAnimate()) {
        start();
      }
    };

    const resizeObserver =
      typeof window.ResizeObserver === "function"
        ? new ResizeObserver(resize)
        : null;
    resizeObserver?.observe(host);

    if (!resizeObserver) {
      window.addEventListener("resize", resize, { passive: true });
    }
    resize();

    return () => {
      disposed = true;
      stop();
      motionPreference.removeEventListener("change", syncMotionPreference);
      observer?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (supportsPointerParallax) {
        hero.removeEventListener("pointermove", onPointerMove);
        hero.removeEventListener("pointerleave", onPointerLeave);
      }
      if (!resizeObserver) {
        window.removeEventListener("resize", resize);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={styles.background}
      data-fallback={!canvasAvailable ? "true" : undefined}
      ref={hostRef}
    >
      <div className={styles.staticFallback} />
      <canvas aria-hidden="true" className={styles.canvas} />
    </div>
  );
}
