import { describe, expect, it, jest } from "@jest/globals";
import { drawHeroIntelligenceFlow } from "@/components/sections/hero-intelligence-flow";
import type { FlowQuality } from "@/components/sections/hero-intelligence-flow";

function createCanvasContext() {
  const gradient = { addColorStop: jest.fn() };
  const context = {
    arc: jest.fn(),
    beginPath: jest.fn(),
    bezierCurveTo: jest.fn(),
    clearRect: jest.fn(),
    closePath: jest.fn(),
    createLinearGradient: jest.fn(() => gradient),
    createRadialGradient: jest.fn(() => gradient),
    fill: jest.fn(),
    fillRect: jest.fn(),
    lineTo: jest.fn(),
    moveTo: jest.fn(),
    restore: jest.fn(),
    save: jest.fn(),
    stroke: jest.fn(),
    translate: jest.fn(),
  } as unknown as CanvasRenderingContext2D;

  return { context, calls: context as unknown as Record<string, jest.Mock> };
}

describe("hero intelligence flow canvas", () => {
  it("draws the complete scene at each responsive quality", () => {
    const callsByQuality = new Map<FlowQuality, number>();

    for (const quality of ["desktop", "tablet", "mobile"] as const) {
      const { context, calls } = createCanvasContext();
      drawHeroIntelligenceFlow(context, 1280, 720, 1.5, 0.2, -0.1, quality);

      expect(calls.clearRect).toHaveBeenCalledWith(0, 0, 1280, 720);
      expect(calls.createRadialGradient).toHaveBeenCalled();
      expect(calls.createLinearGradient).toHaveBeenCalled();
      expect(calls.stroke).toHaveBeenCalled();
      callsByQuality.set(quality, calls.arc.mock.calls.length);
    }

    expect(callsByQuality.get("desktop")).toBeGreaterThan(
      callsByQuality.get("tablet")!,
    );
    expect(callsByQuality.get("tablet")).toBeGreaterThan(
      callsByQuality.get("mobile")!,
    );
  });

  it("does not paint an unmeasured canvas", () => {
    const { context, calls } = createCanvasContext();

    drawHeroIntelligenceFlow(context, 0, 720, 0, 0, 0, "desktop");
    drawHeroIntelligenceFlow(context, 1280, 0, 0, 0, 0, "desktop");

    expect(calls.clearRect).not.toHaveBeenCalled();
    expect(calls.createRadialGradient).not.toHaveBeenCalled();
  });
});
