import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import { TechnologyEcosystem } from "@/components/sections/technology-ecosystem";
import type { EcosystemOrbit } from "@/config/technology-ecosystem";

const orbits = [
  {
    id: "frontend",
    label: "Frontend",
    duration: 24,
    direction: "normal",
    desktopRadius: { x: 40, y: 40 },
    nodes: [
      {
        id: "react",
        label: "React",
        mark: "R",
        angle: 90,
        tone: "blue",
        icon: "react",
      },
    ],
  },
] satisfies readonly EcosystemOrbit[];

describe("TechnologyEcosystem", () => {
  it("renders the orbit animation and its responsive technology list", () => {
    render(<TechnologyEcosystem orbits={orbits} />);

    expect(
      document.querySelector('[data-orbit-track="frontend"]'),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("list", { name: "Frontend" })).toHaveLength(2);
    expect(
      document.querySelector('[data-responsive-list="frontend"]'),
    ).toBeInTheDocument();
    expect(document.querySelectorAll('[data-node="react"]')).toHaveLength(2);
  });
});
