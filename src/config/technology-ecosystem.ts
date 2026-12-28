export type EcosystemNode = Readonly<{
  id: string;
  label: string;
  mark: string;
  angle: number;
  tone: string;
  featured?: boolean;
  icon?:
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
}>;

export type EcosystemOrbit = Readonly<{
  id: string;
  label: string;
  duration: number;
  direction: "normal" | "reverse";
  desktopRadius?: Readonly<{ x: number; y: number }>;
  nodes: readonly EcosystemNode[];
}>;

export const technologyEcosystemOrbits: readonly EcosystemOrbit[] = [];
