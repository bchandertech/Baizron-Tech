import {
  Code2,
  Megaphone,
  Palette,
  Search,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { ServicesEcosystemInteractions } from "./services-ecosystem-interactions";
import styles from "./services-page.module.css";

const ecosystemNodes = [
  {
    icon: Workflow,
    title: ["AI & Automation"],
    detail: "Intelligent workflows",
  },
  {
    icon: Code2,
    title: ["Web & Application", "Development"],
    detail: "Sites, apps & commerce",
  },
  {
    icon: Search,
    title: ["SEO, AEO & GEO"],
    detail: "Search & AI discovery",
  },
  {
    icon: Megaphone,
    title: ["Digital Marketing"],
    detail: "Audience reach & growth",
  },
  {
    icon: Palette,
    title: ["Design & Branding"],
    detail: "UI/UX & visual identity",
  },
  {
    icon: Wrench,
    title: ["Maintenance", "& Support"],
    detail: "Continuous improvement",
  },
] as const satisfies readonly {
  icon: LucideIcon;
  title: readonly string[];
  detail: string;
}[];

const desktopNodePositions = [
  { x: 226, y: 8, line: "M320 170 C320 143 320 119 320 94" },
  { x: 448, y: 110, line: "M389 220 C412 199 432 174 448 153" },
  { x: 448, y: 324, line: "M389 300 C412 321 432 346 448 367" },
  { x: 226, y: 426, line: "M320 350 C320 377 320 401 320 426" },
  { x: 4, y: 324, line: "M251 300 C228 321 208 346 192 367" },
  { x: 4, y: 110, line: "M251 220 C228 199 208 174 192 153" },
] as const;

const mobileNodePositions = [
  { x: 4, y: 8, line: "M160 178 C146 139 118 106 89 86" },
  { x: 186, y: 8, line: "M200 178 C214 139 242 106 271 86" },
  { x: 0, y: 181, line: "M140 220 C133 220 126 220 120 220" },
  { x: 240, y: 181, line: "M220 220 C227 220 234 220 240 220" },
  { x: 0, y: 354, line: "M160 262 C138 300 103 330 68 354" },
  { x: 144, y: 354, line: "M200 262 C204 300 208 330 212 354" },
] as const;

const mobileDetails = [
  "AI integration & workflows",
  "Websites, apps & stores",
  "Search discoverability",
  "Reach & business growth",
  "UI/UX & visual identity",
  "Ongoing improvement",
] as const;

const mobileTitles = [
  ["AI & Automation"],
  ["Web & Application", "Development"],
  ["SEO, AEO & GEO"],
  ["Digital Marketing"],
  ["Design &", "Branding"],
  ["Maintenance", "& Support"],
] as const;

function EcosystemNode({
  icon: Icon,
  title,
  detail,
  x,
  y,
  index,
}: {
  icon: LucideIcon;
  title: readonly string[];
  detail: string;
  x: number;
  y: number;
  index: number;
}) {
  const titleY = title.length > 1 ? 34 : 40;
  return (
    <g
      className={`${styles.ecosystemNode} ${styles[`ecosystemNode${index + 1}`]}`}
      transform={`translate(${x} ${y})`}
    >
      <rect className={styles.nodeSurface} height="86" rx="12" width="188" />
      <rect
        className={styles.nodeIconSurface}
        height="40"
        rx="10"
        width="40"
        x="10"
        y="23"
      />
      <Icon
        aria-hidden="true"
        className={styles.nodeIcon}
        height={19}
        strokeWidth={1.7}
        width={19}
        x={20.5}
        y={33.5}
      />
      <text className={styles.nodeTitle} x="59" y={titleY}>
        {title.map((line, lineIndex) => (
          <tspan key={line} dy={lineIndex === 0 ? 0 : 14} x="59">
            {line}
          </tspan>
        ))}
      </text>
      <text className={styles.nodeDetail} x="59" y={title.length > 1 ? 65 : 58}>
        {detail}
      </text>
    </g>
  );
}

function DesktopEcosystem() {
  return (
    <svg
      aria-hidden="true"
      className={styles.desktopEcosystem}
      focusable="false"
      viewBox="0 0 640 520"
    >
      <defs>
        <radialGradient id="ecosystem-core-desktop" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="var(--color-navy-surface)" />
          <stop offset="100%" stopColor="var(--color-navy)" />
        </radialGradient>
      </defs>
      <g className={styles.ecosystemConnections}>
        {desktopNodePositions.map(({ line }, index) => (
          <path className={styles.connection} d={line} key={`base-${index}`} />
        ))}
        {desktopNodePositions.map(({ line }, index) => (
          <path
            className={`${styles.connectionPulse} ${styles[`pulse${index + 1}`]}`}
            d={line}
            key={`pulse-${index}`}
          />
        ))}
      </g>
      <g className={styles.coreOrbit}>
        <circle className={styles.orbitTrack} cx="320" cy="260" r="115" />
        <circle className={styles.orbitSegment} cx="320" cy="260" r="115" />
        <circle className={styles.orbitInner} cx="320" cy="260" r="98" />
      </g>
      <g className={styles.centralCore}>
        <circle className={styles.coreHalo} cx="320" cy="260" r="84" />
        <circle
          className={styles.coreSphere}
          cx="320"
          cy="260"
          fill="url(#ecosystem-core-desktop)"
          r="74"
        />
        <circle className={styles.coreInnerRing} cx="320" cy="260" r="62" />
        <path className={styles.coreSweep} d="M276 226 A60 60 0 0 1 355 218" />
        <text
          className={styles.brandMonogram}
          textAnchor="middle"
          x="320"
          y="257"
        >
          B
        </text>
        <text
          className={styles.brandWordmark}
          textAnchor="middle"
          x="320"
          y="280"
        >
          BAIZRON
        </text>
        <text
          className={styles.brandCaption}
          textAnchor="middle"
          x="320"
          y="298"
        >
          INTELLIGENT SYSTEMS
        </text>
      </g>
      {ecosystemNodes.map((node, index) => (
        <EcosystemNode
          {...node}
          {...desktopNodePositions[index]}
          index={index}
          key={node.detail}
        />
      ))}
    </svg>
  );
}

function MobileEcosystem() {
  return (
    <svg
      aria-hidden="true"
      className={styles.mobileEcosystem}
      focusable="false"
      viewBox="0 0 360 440"
    >
      <defs>
        <radialGradient id="ecosystem-core-mobile" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="var(--color-navy-surface)" />
          <stop offset="100%" stopColor="var(--color-navy)" />
        </radialGradient>
      </defs>
      <g className={styles.ecosystemConnections}>
        {mobileNodePositions.map(({ line }, index) => (
          <path className={styles.connection} d={line} key={`base-${index}`} />
        ))}
        {mobileNodePositions.map(({ line }, index) => (
          <path
            className={`${styles.connectionPulse} ${styles[`pulse${index + 1}`]}`}
            d={line}
            key={`pulse-${index}`}
          />
        ))}
      </g>
      <g className={styles.mobileCoreOrbit}>
        <circle className={styles.orbitTrack} cx="180" cy="220" r="57" />
        <circle className={styles.orbitSegment} cx="180" cy="220" r="57" />
        <circle className={styles.orbitInner} cx="180" cy="220" r="49" />
      </g>
      <g className={styles.mobileCentralCore}>
        <circle className={styles.coreHalo} cx="180" cy="220" r="45" />
        <circle
          className={styles.coreSphere}
          cx="180"
          cy="220"
          fill="url(#ecosystem-core-mobile)"
          r="39"
        />
        <text
          className={styles.brandMonogram}
          textAnchor="middle"
          x="180"
          y="218"
        >
          B
        </text>
        <text
          className={styles.brandWordmark}
          textAnchor="middle"
          x="180"
          y="236"
        >
          BAIZRON
        </text>
      </g>
      {ecosystemNodes.map((node, index) => {
        const Icon = node.icon;
        const isSideNode = index === 2 || index === 3;
        const isBottomNode = index === 4 || index === 5;
        const isCentered = isSideNode || isBottomNode;
        const cardWidth = isSideNode ? 120 : isBottomNode ? 136 : 170;
        const iconX = isSideNode ? 43 : isBottomNode ? (cardWidth - 34) / 2 : 9;
        const textX = isCentered ? cardWidth / 2 : 51;
        const iconY = isSideNode ? 4 : isBottomNode ? 5 : 22;

        return (
          <g
            className={`${styles.ecosystemNode} ${styles[`ecosystemNode${index + 1}`]}`}
            key={`mobile-${node.detail}`}
            transform={`translate(${mobileNodePositions[index].x} ${mobileNodePositions[index].y})`}
          >
            <rect
              className={styles.nodeSurface}
              height="78"
              rx="11"
              width={cardWidth}
            />
            <rect
              className={styles.nodeIconSurface}
              height="34"
              rx="9"
              width="34"
              x={iconX}
              y={iconY}
            />
            <Icon
              aria-hidden="true"
              className={styles.nodeIcon}
              height={17}
              strokeWidth={1.7}
              width={17}
              x={iconX + 8.5}
              y={iconY + 8.5}
            />
            <text
              className={styles.nodeTitleMobile}
              textAnchor={isCentered ? "middle" : undefined}
              x={textX}
              y={isCentered ? 49 : 32}
            >
              <tspan>{mobileTitles[index][0]}</tspan>
              {mobileTitles[index][1] && (
                <tspan dy="13" x={textX}>
                  {mobileTitles[index][1]}
                </tspan>
              )}
            </text>
            <text
              className={styles.nodeDetailMobile}
              textAnchor={isCentered ? "middle" : undefined}
              x={textX}
              y={isCentered ? 67 : node.title[1] ? 62 : 54}
            >
              {mobileDetails[index]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MobileEcosystemCards() {
  return (
    <div className={styles.mobileEcosystemCards}>
      <div className={styles.mobileEcosystemCore}>
        <span className={styles.mobileEcosystemMonogram}>B</span>
        <span>BAIZRON</span>
      </div>
      <div className={styles.mobileEcosystemGrid}>
        {ecosystemNodes.map(({ icon: Icon }, index) => (
          <article
            className={styles.mobileEcosystemCard}
            key={`mobile-card-${mobileDetails[index]}`}
          >
            <span className={styles.mobileEcosystemIcon}>
              <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
            </span>
            <p className={styles.mobileEcosystemTitle}>
              {mobileTitles[index].join(" ")}
            </p>
            <p>{mobileDetails[index]}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ServicesEcosystem() {
  return (
    <ServicesEcosystemInteractions
      className={styles.heroVisual}
      ariaLabel="Baizron intelligent business ecosystem connecting AI and automation, web and application development, search, marketing, design, and ongoing support"
    >
      <span className={styles.visualAtmosphere} aria-hidden="true" />
      <DesktopEcosystem />
      <MobileEcosystem />
      <MobileEcosystemCards />
    </ServicesEcosystemInteractions>
  );
}
