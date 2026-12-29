"use client";

import { useEffect, useRef } from "react";
import styles from "./contact-page.module.css";

export function ContactHeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const supportsParallax = window.matchMedia("(pointer: fine)").matches;
    const context = canvas.getContext("2d");
    if (!context) return;
    const parallaxTarget = canvas.parentElement;

    const theme = getComputedStyle(document.documentElement);
    const gold = theme.getPropertyValue("--color-gold").trim();
    const blue = theme.getPropertyValue("--color-royal").trim();
    let frame = 0;
    let visible = true;
    let active = !document.hidden;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let mobile = window.innerWidth <= 768;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      mobile = window.innerWidth <= 768;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (reduceMotion) draw(0, false);
    };

    const pointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointerX =
        ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 12;
      pointerY =
        ((event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 8;
    };

    const visibilityChange = () => {
      active = !document.hidden;
      if (active && visible && !reduceMotion) {
        cancelAnimationFrame(frame);
        draw(performance.now());
      } else {
        cancelAnimationFrame(frame);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && active && !reduceMotion) {
        cancelAnimationFrame(frame);
        draw(performance.now());
      } else {
        cancelAnimationFrame(frame);
      }
    });

    const nodes = [
      [0.61, 0.3],
      [0.75, 0.23],
      [0.86, 0.38],
      [0.8, 0.58],
      [0.64, 0.68],
      [0.53, 0.49],
      [0.91, 0.76],
    ] as const;
    const connections = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [3, 6],
    ] as const;

    function draw(time: number, animate = true) {
      if (animate && (!visible || !active || reduceMotion)) return;
      context!.clearRect(0, 0, width, height);
      const t = animate ? time * 0.00018 : 0;
      const centerX = width * 0.76;
      const centerY = height * 0.5;

      context!.save();
      context!.translate(pointerX, pointerY);

      const glow = context!.createRadialGradient(
        centerX,
        centerY,
        2,
        centerX,
        centerY,
        width * 0.38,
      );
      glow.addColorStop(0, `color-mix(in srgb, ${gold} 13%, transparent)`);
      glow.addColorStop(1, "transparent");
      context!.fillStyle = glow;
      context!.fillRect(0, 0, width, height);

      const ringCount = mobile ? 2 : 4;
      for (let ring = 0; ring < ringCount; ring += 1) {
        const rotation =
          -0.52 +
          ring * 0.19 +
          (animate ? Math.sin(t * (0.7 + ring * 0.1)) * 0.035 : 0);
        context!.save();
        context!.translate(centerX, centerY);
        context!.rotate(rotation);
        context!.beginPath();
        context!.ellipse(
          0,
          0,
          width * (0.095 + ring * 0.061),
          height * (0.065 + ring * 0.039),
          0,
          0,
          Math.PI * 2,
        );
        context!.strokeStyle = ring % 2 === 1 ? gold : blue;
        context!.globalAlpha = ring % 2 === 1 ? 0.26 : 0.2;
        context!.lineWidth = ring === 1 ? 1.5 : 1;
        context!.stroke();
        context!.beginPath();
        context!.ellipse(
          0,
          0,
          width * (0.095 + ring * 0.061),
          height * (0.065 + ring * 0.039),
          0,
          Math.PI * 1.08,
          Math.PI * 1.72,
        );
        context!.globalAlpha = 0.54;
        context!.strokeStyle = ring % 2 === 1 ? gold : blue;
        context!.stroke();
        const angle =
          t * (0.55 + ring * 0.12) + (ring * Math.PI * 2) / ringCount;
        context!.beginPath();
        context!.arc(
          Math.cos(angle) * width * (0.095 + ring * 0.061),
          Math.sin(angle) * height * (0.065 + ring * 0.039),
          ring === 0 ? 2.4 : 1.8,
          0,
          Math.PI * 2,
        );
        context!.globalAlpha = 0.9;
        context!.fillStyle = ring % 2 === 1 ? gold : blue;
        context!.fill();
        context!.restore();
      }

      const points = nodes.map(([nx, ny]) => [width * nx, height * ny]);
      connections.forEach(([from, to], index) => {
        const [startX, startY] = points[from];
        const [endX, endY] = points[to];
        context!.beginPath();
        context!.moveTo(startX, startY);
        context!.quadraticCurveTo(
          (startX + endX) / 2 + (index % 2 ? 18 : -18),
          (startY + endY) / 2 - 12,
          endX,
          endY,
        );
        context!.strokeStyle = index % 3 === 0 ? gold : blue;
        context!.globalAlpha = 0.22;
        context!.stroke();

        const progress = animate ? (t * 0.75 + index * 0.17) % 1 : 0.46;
        const controlX = (startX + endX) / 2 + (index % 2 ? 18 : -18);
        const controlY = (startY + endY) / 2 - 12;
        const pulseX =
          (1 - progress) * (1 - progress) * startX +
          2 * (1 - progress) * progress * controlX +
          progress * progress * endX;
        const pulseY =
          (1 - progress) * (1 - progress) * startY +
          2 * (1 - progress) * progress * controlY +
          progress * progress * endY;
        context!.beginPath();
        context!.arc(pulseX, pulseY, mobile ? 1.7 : 2.2, 0, Math.PI * 2);
        context!.globalAlpha = 0.92;
        context!.fillStyle = index % 3 === 0 ? gold : blue;
        context!.fill();
      });

      nodes.forEach(([nx, ny], index) => {
        const x = width * nx;
        const y = height * ny;
        const pulse = animate
          ? 0.5 + (Math.sin(t * 5 + index) + 1) * 0.25
          : 0.65;
        context!.beginPath();
        context!.arc(x, y, mobile ? 2.1 : 2.8, 0, Math.PI * 2);
        context!.globalAlpha = 0.15 + pulse * 0.15;
        context!.fillStyle = index % 3 === 1 ? gold : blue;
        context!.fill();
        context!.beginPath();
        context!.arc(x, y, mobile ? 1.15 : 1.5, 0, Math.PI * 2);
        context!.globalAlpha = 0.95;
        context!.fillStyle = index % 3 === 1 ? gold : "white";
        context!.fill();
      });

      const particleCount = mobile ? 7 : 15;
      for (let index = 0; index < particleCount; index += 1) {
        const progress = animate
          ? (t * (0.22 + (index % 4) * 0.035) + index * 0.19) % 1
          : index / particleCount;
        const x = width * (0.48 + progress * 0.48);
        const wave = Math.sin(progress * Math.PI * 2 + index * 0.8);
        const y =
          height * (0.2 + ((index * 0.137) % 0.68)) + wave * (mobile ? 5 : 11);
        context!.beginPath();
        context!.arc(x, y, index % 4 === 0 ? 1.8 : 1.2, 0, Math.PI * 2);
        context!.globalAlpha = index % 4 === 0 ? 0.72 : 0.43;
        context!.fillStyle = index % 3 === 0 ? gold : blue;
        context!.fill();
      }

      context!.globalAlpha = 1;
      context!.restore();
      if (animate) frame = requestAnimationFrame(draw);
    }

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    if (supportsParallax) {
      parallaxTarget?.addEventListener("pointermove", pointerMove);
    }
    document.addEventListener("visibilitychange", visibilityChange);
    if (reduceMotion) draw(0, false);
    else draw(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (supportsParallax) {
        parallaxTarget?.removeEventListener("pointermove", pointerMove);
      }
      document.removeEventListener("visibilitychange", visibilityChange);
    };
  }, []);

  return (
    <canvas
      aria-hidden="true"
      className={styles.heroBackground}
      ref={canvasRef}
    />
  );
}
