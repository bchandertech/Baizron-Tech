import { afterEach, describe, expect, it } from "@jest/globals";
import userEvent from "@testing-library/user-event";
import { cleanup, render, screen } from "@testing-library/react";
import { siteChannels, siteConfig } from "@/config/site";
import { WhatsAppWidget } from "@/components/whatsapp/whatsapp-widget";

const originalPhone = siteConfig.phone;
const originalWhatsAppVerification = siteChannels.whatsappVerified;
const originalAudioContext = window.AudioContext;

afterEach(() => {
  cleanup();
  siteConfig.phone = originalPhone;
  Reflect.set(siteChannels, "whatsappVerified", originalWhatsAppVerification);
  Object.defineProperty(window, "AudioContext", {
    configurable: true,
    value: originalAudioContext,
  });
});

describe("WhatsAppWidget", () => {
  it("stays hidden until WhatsApp is independently verified", () => {
    Reflect.set(siteChannels, "whatsappVerified", false);
    render(<WhatsAppWidget />);

    expect(
      screen.queryByRole("complementary", { name: "WhatsApp contact" }),
    ).not.toBeInTheDocument();
  });

  it("links to the verified WhatsApp number", () => {
    Reflect.set(siteChannels, "whatsappVerified", true);
    siteConfig.phone = { value: "+91 70426 10557", status: "confirmed" };

    render(<WhatsAppWidget />);

    expect(
      screen.getByRole("link", {
        name: "Chat with Baizron Technology on WhatsApp",
      }),
    ).toHaveAttribute("href", "https://wa.me/917042610557");
    expect(screen.queryByText("+91 70426 10557")).not.toBeInTheDocument();
  });

  it("links the icon in local preview without showing a phone number pill", () => {
    Reflect.set(siteChannels, "whatsappVerified", false);
    siteConfig.phone = { value: "+91 70426 10557", status: "confirmed" };

    render(<WhatsAppWidget localPreview />);

    expect(
      screen.getByRole("link", {
        name: "Chat with Baizron Technology on WhatsApp",
      }),
    ).toHaveAttribute("href", "https://wa.me/917042610557");
    expect(screen.queryByText("+91 70426 10557")).not.toBeInTheDocument();
  });

  it("does not render a sound control or instantiate audio after page interaction", async () => {
    Reflect.set(siteChannels, "whatsappVerified", true);
    siteConfig.phone = { value: "+91 9876543210", status: "confirmed" };
    const mockAudioContext = jest.fn();
    Object.defineProperty(window, "AudioContext", {
      configurable: true,
      value: mockAudioContext,
    });

    render(<WhatsAppWidget />);
    await userEvent.setup().click(document.body);

    expect(
      screen.queryByRole("button", { name: /movement sounds/i }),
    ).not.toBeInTheDocument();
    expect(mockAudioContext).not.toHaveBeenCalled();
  });

  it("does not create audio for the verified WhatsApp widget", () => {
    Reflect.set(siteChannels, "whatsappVerified", true);
    siteConfig.phone = { value: "+91 9876543210", status: "confirmed" };
    const mockAudioContext = jest.fn();
    Object.defineProperty(window, "AudioContext", {
      configurable: true,
      value: mockAudioContext,
    });

    render(<WhatsAppWidget />);
    expect(
      screen.getByRole("complementary", { name: "WhatsApp contact" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /movement sounds/i }),
    ).not.toBeInTheDocument();
    expect(mockAudioContext).not.toHaveBeenCalled();
  });
});
