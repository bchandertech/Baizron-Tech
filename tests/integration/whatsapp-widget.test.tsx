import { afterEach, describe, expect, it } from "@jest/globals";
import userEvent from "@testing-library/user-event";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { siteConfig } from "@/config/site";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";

const originalPhone = siteConfig.phone;
const originalMessage = siteConfig.whatsappMessage;
const originalGetAnimations = HTMLElement.prototype.getAnimations;
const originalRequestAnimationFrame = window.requestAnimationFrame;
const originalCancelAnimationFrame = window.cancelAnimationFrame;
const originalAudioContext = window.AudioContext;

afterEach(() => {
  cleanup();
  siteConfig.phone = originalPhone;
  siteConfig.whatsappMessage = originalMessage;
  if (originalGetAnimations) {
    HTMLElement.prototype.getAnimations = originalGetAnimations;
  } else {
    delete (HTMLElement.prototype as Partial<HTMLElement>).getAnimations;
  }
  window.requestAnimationFrame = originalRequestAnimationFrame;
  window.cancelAnimationFrame = originalCancelAnimationFrame;
  Object.defineProperty(window, "AudioContext", {
    configurable: true,
    value: originalAudioContext,
  });
});

describe("WhatsAppWidget", () => {
  it("stays hidden until the WhatsApp number and message are confirmed", () => {
    render(<WhatsAppWidget />);

    expect(
      screen.queryByRole("complementary", { name: "WhatsApp contact" }),
    ).not.toBeInTheDocument();
  });

  it("links to the confirmed number with an encoded message", () => {
    siteConfig.phone = { value: "+91 9876543210", status: "confirmed" };
    siteConfig.whatsappMessage = {
      value: "Hello & welcome",
      status: "confirmed",
    };

    render(<WhatsAppWidget />);

    expect(
      screen.getByRole("link", {
        name: "Chat with Baizron Technology on WhatsApp",
      }),
    ).toHaveAttribute(
      "href",
      "https://wa.me/919876543210?text=Hello%20%26%20welcome",
    );
  });

  it("starts muted and remains muted after unrelated page interaction", async () => {
    siteConfig.phone = { value: "+91 9876543210", status: "confirmed" };
    siteConfig.whatsappMessage = {
      value: "Hello",
      status: "confirmed",
    };
    const mockAudioContext = jest.fn();
    Object.defineProperty(window, "AudioContext", {
      configurable: true,
      value: mockAudioContext,
    });

    render(<WhatsAppWidget />);
    await userEvent.setup().click(document.body);

    expect(
      screen.getByRole("button", { name: "Enable robot movement sounds" }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(mockAudioContext).not.toHaveBeenCalled();
  });

  it("plays the synthesized sweep only during robot movement when enabled", async () => {
    siteConfig.phone = { value: "+91 9876543210", status: "confirmed" };
    siteConfig.whatsappMessage = {
      value: "Hello",
      status: "confirmed",
    };
    const oscillatorStart = jest.fn();
    const oscillatorStop = jest.fn();
    let animationTime = 1000;
    let queuedFrame: FrameRequestCallback | null = null;
    const resume = jest.fn().mockResolvedValue(undefined);
    const mockAudioContext = jest.fn(function MockAudioContext() {
      return {
        currentTime: 0,
        state: "running",
        destination: {},
        createGain: () => ({
          gain: {
            value: 0,
            cancelScheduledValues: jest.fn(),
            setValueAtTime: jest.fn(),
            exponentialRampToValueAtTime: jest.fn(),
          },
          connect: jest.fn(),
          disconnect: jest.fn(),
        }),
        createOscillator: () => ({
          type: "triangle",
          frequency: {
            setValueAtTime: jest.fn(),
            exponentialRampToValueAtTime: jest.fn(),
          },
          connect: jest.fn(),
          disconnect: jest.fn(),
          onended: null,
          start: oscillatorStart,
          stop: oscillatorStop,
        }),
        resume,
        close: jest.fn().mockResolvedValue(undefined),
      };
    });
    Object.defineProperty(window, "AudioContext", {
      configurable: true,
      value: mockAudioContext,
    });
    Object.defineProperty(HTMLElement.prototype, "getAnimations", {
      configurable: true,
      value: () => [
        {
          get currentTime() {
            return animationTime;
          },
          effect: {
            getComputedTiming: () => ({ duration: 28_000 }),
          },
        },
      ],
    });
    Object.defineProperty(window, "requestAnimationFrame", {
      configurable: true,
      value: (callback: FrameRequestCallback) => {
        queuedFrame = callback;
        return 1;
      },
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      configurable: true,
      value: jest.fn(),
    });

    render(<WhatsAppWidget />);
    expect(mockAudioContext).not.toHaveBeenCalled();

    await userEvent
      .setup()
      .click(
        screen.getByRole("button", { name: "Enable robot movement sounds" }),
      );

    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Mute robot movement sounds" }),
      ).toBeInTheDocument(),
    );
    expect(oscillatorStart).not.toHaveBeenCalled();

    const advanceFrame = () => {
      const callback = queuedFrame;
      expect(callback).not.toBeNull();
      queuedFrame = null;
      act(() => callback?.(0));
    };

    await waitFor(() => expect(queuedFrame).not.toBeNull());
    advanceFrame();
    animationTime = 1200;
    advanceFrame();
    expect(oscillatorStart).not.toHaveBeenCalled();

    animationTime = 3700;
    advanceFrame();
    expect(oscillatorStart).toHaveBeenCalledTimes(1);

    animationTime = 3900;
    advanceFrame();
    expect(oscillatorStart).toHaveBeenCalledTimes(1);

    animationTime = 4000;
    advanceFrame();
    expect(oscillatorStop).toHaveBeenCalled();

    animationTime = 14050;
    advanceFrame();
    expect(oscillatorStart).toHaveBeenCalledTimes(2);

    animationTime = 14500;
    advanceFrame();
    const stopsBeforeMute = oscillatorStop.mock.calls.length;

    await userEvent
      .setup()
      .click(
        screen.getByRole("button", { name: "Mute robot movement sounds" }),
      );
    expect(oscillatorStop).toHaveBeenCalledTimes(stopsBeforeMute + 1);
    expect(
      screen.getByRole("button", { name: "Enable robot movement sounds" }),
    ).toHaveAttribute("aria-pressed", "false");
    const startsAfterMute = oscillatorStart.mock.calls.length;
    animationTime = 31_700;
    advanceFrame();
    expect(oscillatorStart).toHaveBeenCalledTimes(startsAfterMute);
  });
});
