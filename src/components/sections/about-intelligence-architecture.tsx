import { Bot, Code2, Palette, TrendingUp, type LucideIcon } from "lucide-react";
import { AboutIntelligenceArchitectureInteractions } from "./about-intelligence-architecture-interactions";
import styles from "./about-intelligence-architecture.module.css";

type ModulePosition = "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

const expertiseModules: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  position: ModulePosition;
}[] = [
  {
    icon: Bot,
    title: "AI Engineering",
    subtitle: "Intelligence & Innovation",
    position: "topLeft",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    subtitle: "Architecture & Automation",
    position: "topRight",
  },
  {
    icon: Palette,
    title: "Creative Design",
    subtitle: "Experience & Identity",
    position: "bottomLeft",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth",
    subtitle: "Search & Strategy",
    position: "bottomRight",
  },
];

export function AboutIntelligenceArchitecture() {
  return (
    <AboutIntelligenceArchitectureInteractions>
      <svg
        className={styles.connections}
        viewBox="0 0 800 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g className={styles.technicalGrid}>
          <path d="M400 320 690 470 400 620 110 470Z" />
          <path d="M400 350 630 470 400 590 170 470Z" />
          <path d="M400 380 570 470 400 560 230 470Z" />
          <path d="m250 392 300 156M550 392 250 548M182 433h436M128 462h544M182 491h436M250 520h300" />
        </g>
        <g className={styles.connectionPaths}>
          <path d="M328 88C350 112 348 205 370 278" />
          <path d="M472 88C450 112 452 205 430 278" />
          <path d="M328 712C350 688 348 635 370 610" />
          <path d="M472 712C450 688 452 635 430 610" />
        </g>
        <g className={styles.dataPulses}>
          <circle className={styles.incomingOne} r="5" />
          <circle className={styles.incomingTwo} r="5" />
          <circle className={styles.incomingThree} r="5" />
          <circle className={styles.incomingFour} r="5" />
          <circle className={styles.outgoingOne} r="4" />
          <circle className={styles.outgoingTwo} r="4" />
          <circle className={styles.outgoingThree} r="4" />
          <circle className={styles.outgoingFour} r="4" />
        </g>
      </svg>

      <svg
        className={styles.core}
        viewBox="0 0 800 640"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <g className={styles.baseTier}>
          <path className={styles.baseRight} d="m560 499-160 64v42l160-79z" />
          <path className={styles.baseLeft} d="m240 499 160 64v42l-160-79z" />
          <path className={styles.baseTop} d="m400 435 160 64-160 64-160-64z" />
          <path
            className={styles.baseCircuit}
            d="m284 500 70-28m20 46 64-26m-8 54 86-34m-171-40 28-11m-38 59 34-13m51-62 32-13"
          />
          <text className={styles.tierLabel} x="400" y="516">
            DIGITAL EXPERIENCE
          </text>
        </g>

        <g className={styles.engineeringTier}>
          <path
            className={styles.engineeringRight}
            d="m550 330-150 60v35l150-60z"
          />
          <path
            className={styles.engineeringLeft}
            d="m250 330 150 60v35l-150-60z"
          />
          <path
            className={styles.engineeringTop}
            d="m400 270 150 60-150 60-150-60z"
          />
          <path
            className={styles.engineeringCircuit}
            d="m295 330 42-17 37 15 37-15 41 16m-128 24 33 13m61-28 37-15m-4 42 39-16"
          />
          <text className={styles.tierLabel} x="400" y="354">
            ENGINEERING
          </text>
        </g>

        <g className={styles.intelligenceTier}>
          <path
            className={styles.intelligenceRight}
            d="m544 170-144 58v32l144-58z"
          />
          <path
            className={styles.intelligenceLeft}
            d="m256 170 144 58v32l-144-58z"
          />
          <path
            className={styles.intelligenceTop}
            d="m400 112 144 58-144 58-144-58z"
          />
          <path
            className={styles.intelligenceCircuit}
            d="m296 172 49-20 25 10m60 23 30-12 42 17m-130-37v22m-44-11 21 9m45 21 17-7 20 8"
          />
          <text className={styles.intelligenceLabel} x="400" y="145">
            INTELLIGENCE
          </text>
          <text className={styles.brandMark} x="400" y="211">
            B
          </text>
          <circle className={styles.coreNode} cx="400" cy="224" r="3" />
        </g>
      </svg>

      {expertiseModules.map(({ icon: Icon, title, subtitle, position }) => (
        <div
          className={`${styles.module} ${styles[position]}`}
          key={position}
          aria-hidden="true"
        >
          <span className={styles.moduleIcon}>
            <Icon size={16} strokeWidth={1.7} />
          </span>
          <span className={styles.moduleCopy}>
            <span className={styles.moduleTitle}>{title}</span>
            <span className={styles.moduleSubtitle}>{subtitle}</span>
          </span>
        </div>
      ))}
    </AboutIntelligenceArchitectureInteractions>
  );
}
