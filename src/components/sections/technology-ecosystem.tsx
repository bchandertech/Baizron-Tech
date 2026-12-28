"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { Network } from "lucide-react";
import {
  siClaude,
  siCloudflare,
  siCss,
  siExpress,
  siGithub,
  siGithubcopilot,
  siGooglegemini,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  siTailwindcss,
} from "simple-icons";
import {
  technologyEcosystemOrbits,
  type EcosystemOrbit,
  type EcosystemNode,
} from "@/config/technology-ecosystem";
import styles from "./technology-ecosystem.module.css";

type EcosystemStyle = CSSProperties & Record<`--${string}`, string>;
const desktopViewportQuery = "(min-width: 1025px)";

function subscribeToDesktopViewport(onChange: () => void) {
  const mediaQuery = window.matchMedia(desktopViewportQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getDesktopViewportSnapshot() {
  return window.matchMedia(desktopViewportQuery).matches;
}

function getServerDesktopViewportSnapshot() {
  return false;
}

type TechnologyIconId =
  | "react"
  | "nextjs"
  | "tailwind"
  | "javascript"
  | "typescript"
  | "github"
  | "nodejs"
  | "html5"
  | "css"
  | "python"
  | "express"
  | "postgresql"
  | "mongodb"
  | "claude"
  | "gemini"
  | "copilot"
  | "googlecloud"
  | "cloudflare";

const technologyIcons = {
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  javascript: siJavascript,
  typescript: siTypescript,
  github: siGithub,
  nodejs: siNodedotjs,
  html5: siHtml5,
  css: siCss,
  python: siPython,
  express: siExpress,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  claude: siClaude,
  gemini: siGooglegemini,
  copilot: siGithubcopilot,
  googlecloud: siGooglecloud,
  cloudflare: siCloudflare,
} satisfies Record<TechnologyIconId, typeof siReact>;

function NodeMark({ node }: { node: EcosystemNode }) {
  const icon = node.icon ? technologyIcons[node.icon] : null;

  return (
    <span aria-hidden="true" className={styles.nodeMark}>
      {node.id === "rest-api" ? (
        <Network size={16} strokeWidth={2} />
      ) : node.id === "openai" ? (
        <svg focusable="false" viewBox="0 0 24 24">
          <path
            d="M12 2.5 15 4l3-.2 1.7 2.4 2.5 1.7-.3 3.1 1 2.7-1.8 2.5-.8 3-2.8.7-2.2 2.1-2.8-.9-2.8.9-2.2-2.1-2.8-.7-.8-3L2.1 16l1-2.7-.3-3.1 2.5-1.7L7 6.1l3 .2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      ) : node.id === "aws" ? (
        <svg focusable="false" viewBox="0 0 24 24">
          <path
            d="M5.2 15.6h13.1a3.7 3.7 0 0 0 .2-7.4 5.2 5.2 0 0 0-9.8-1.7A4.6 4.6 0 0 0 5.2 15.6Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 17.2c3.1 2.2 7.6 2.5 11.1.1"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      ) : icon ? (
        <svg focusable="false" viewBox="0 0 24 24">
          <path d={icon.path} fill={`#${icon.hex}`} />
        </svg>
      ) : (
        node.mark
      )}
    </span>
  );
}

function getNodePosition(
  orbits: readonly EcosystemOrbit[],
  orbitId: string,
  nodeId: string,
) {
  const orbit = orbits.find(({ id }) => id === orbitId);
  const node = orbit?.nodes.find(({ id }) => id === nodeId);
  if (!orbit?.desktopRadius || !node)
    throw new Error(`Unknown technology ecosystem node: ${nodeId}`);

  const radians = ((node.angle - 90) * Math.PI) / 180;
  return {
    x: Number((50 + orbit.desktopRadius.x * Math.cos(radians)).toFixed(4)),
    y: Number((50 + orbit.desktopRadius.y * Math.sin(radians)).toFixed(4)),
  };
}

export function TechnologyEcosystem({
  orbits = technologyEcosystemOrbits,
}: {
  orbits?: readonly EcosystemOrbit[];
} = {}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;

    if (!scene || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "48px", threshold: 0.08 },
    );

    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      aria-labelledby="technology-ecosystem-caption"
      className={styles.figure}
      data-technology-ecosystem=""
    >
      <div
        className={styles.scene}
        data-motion={isVisible ? "running" : "paused"}
        data-technology-scene=""
        ref={sceneRef}
      >
        <div aria-hidden="true" className={styles.ambientLight} />

        {orbits.map((orbit) => (
          <div
            aria-hidden="true"
            className={styles.orbitTrack}
            data-orbit-track={orbit.id}
            key={orbit.id}
          >
            <span className={styles.orbitArc} data-orbit-arc="" />
          </div>
        ))}

        <svg
          aria-hidden="true"
          className={styles.connections}
          focusable="false"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <path d="M 50 50 Q 43 29 50 8" pathLength="1" />
          <path d="M 50 50 Q 73 43 92 50" pathLength="1" />
          <path d="M 50 50 Q 39 71 50 92" pathLength="1" />
          <path d="M 50 50 Q 27 39 8 50" pathLength="1" />
        </svg>

        {orbits
          .filter(({ nodes }) => nodes.length > 0)
          .map((orbit) => {
            const radius = orbit.desktopRadius;
            if (!radius) {
              throw new Error(`Missing orbit radius: ${orbit.id}`);
            }

            return (
              <ul
                aria-label={orbit.label}
                className={styles.nodeOrbit}
                data-orbit={orbit.id}
                key={orbit.id}
                style={
                  {
                    "--orbit-duration": `${orbit.duration}s`,
                    "--orbit-direction": orbit.direction,
                    "--orbit-counter-direction":
                      orbit.direction === "normal" ? "reverse" : "normal",
                  } as EcosystemStyle
                }
              >
                {orbit.nodes.map((node) => {
                  const position = getNodePosition(orbits, orbit.id, node.id);
                  return (
                    <li
                      className={styles.node}
                      data-featured={node.featured ? "true" : undefined}
                      data-node={node.id}
                      data-tone={node.tone}
                      key={node.id}
                      style={
                        {
                          "--desktop-left": `${position.x}%`,
                          "--desktop-top": `${position.y}%`,
                        } as EcosystemStyle
                      }
                    >
                      <span className={styles.nodeFace} data-node-face="">
                        <NodeMark node={node} />
                        <span className={styles.nodeLabel}>{node.label}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            );
          })}

        <div
          aria-label="Primary services"
          className={styles.fixedPrimary}
          role="group"
        >
          <span
            className={styles.fixedPrimaryNode}
            data-fixed-primary="web-development"
          >
            <span aria-hidden="true" className={styles.fixedPrimaryMark}>
              <svg focusable="false" viewBox="0 0 24 24">
                <path
                  d="m8.5 5-6 7 6 7M15.5 5l6 7-6 7M14 3l-4 18"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </span>
            <span className={styles.fixedPrimaryLabel} />
          </span>
          <span
            className={styles.fixedPrimaryNode}
            data-fixed-primary="seo-digital-marketing"
          >
            <span aria-hidden="true" className={styles.fixedPrimaryMark}>
              <svg focusable="false" viewBox="0 0 24 24">
                <circle
                  cx="10.5"
                  cy="10.5"
                  r="5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m15 15 5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </span>
            <span className={styles.fixedPrimaryLabel} />
          </span>
        </div>

        <div className={styles.core} data-sphere="">
          <strong />
          <span className={styles.coreName} />
          <span aria-hidden="true" className={styles.corePulse} />
        </div>

        {orbits.map((orbit) => (
          <span
            aria-hidden="true"
            className={styles.particleOrbit}
            data-particle={orbit.id}
            key={orbit.id}
            style={
              {
                "--orbit-duration": `${orbit.duration}s`,
                "--orbit-direction": orbit.direction,
                ...(orbit.desktopRadius
                  ? { "--particle-top": `${50 - orbit.desktopRadius.y}%` }
                  : {}),
              } as EcosystemStyle
            }
          />
        ))}
      </div>

      <div className={styles.responsiveLayers}>
        {orbits
          .filter(({ nodes }) => nodes.length > 0)
          .map((orbit) => (
            <section
              aria-labelledby={`ecosystem-layer-${orbit.id}`}
              className={styles.responsiveLayer}
              data-responsive-orbit={orbit.id}
              key={orbit.id}
            >
              <h3
                className={styles.responsiveLayerTitle}
                id={`ecosystem-layer-${orbit.id}`}
              >
                {orbit.label}
              </h3>
              <ul
                aria-labelledby={`ecosystem-layer-${orbit.id}`}
                className={styles.responsiveNodes}
                data-responsive-list={orbit.id}
              >
                {orbit.nodes.map((node) => (
                  <li
                    className={styles.node}
                    data-featured={node.featured ? "true" : undefined}
                    data-node={node.id}
                    data-tone={node.tone}
                    key={node.id}
                  >
                    <span className={styles.nodeFace} data-node-face="">
                      <NodeMark node={node} />
                      <span className={styles.nodeLabel}>{node.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>

      <figcaption hidden id="technology-ecosystem-caption" />
    </figure>
  );
}

export function TechnologyEcosystemViewport({
  className,
  orbits,
}: {
  className: string;
  orbits?: readonly EcosystemOrbit[];
}) {
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopViewport,
    getDesktopViewportSnapshot,
    getServerDesktopViewportSnapshot,
  );

  if (!isDesktop) {
    return null;
  }

  return (
    <div className={className} data-artwork-slot="services-overview">
      <TechnologyEcosystem orbits={orbits} />
    </div>
  );
}
