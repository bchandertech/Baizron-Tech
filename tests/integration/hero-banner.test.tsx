import { describe, expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { HeroBanner } from "@/components/sections/hero-banner";

describe("HeroBanner", () => {
  it("supports pausing and playing the continuous animation", () => {
    render(<HeroBanner />);
    const pauseButton = screen.getByRole("button", {
      name: "Pause Hero animation",
    });

    fireEvent.click(pauseButton);
    expect(
      screen.getByRole("button", { name: "Play Hero animation" }),
    ).toBeInTheDocument();
  });
});
