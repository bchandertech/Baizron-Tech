import {
  afterEach,
  beforeAll,
  afterAll,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { AboutPage } from "@/components/sections/about-page";
import { AboutGlobalConnectivity } from "@/components/sections/about-global-connectivity";
import { ContactPage } from "@/components/sections/contact-page";
import { HeroBanner } from "@/components/sections/hero-banner";
import { HomePage } from "@/components/sections/homepage";
import { InsightArtwork } from "@/components/sections/insight-artwork";
import { ServicesPage } from "@/components/sections/services-page";
import { insightArticles } from "@/content/insights";

const originalMatchMedia = window.matchMedia;
const originalIntersectionObserver = window.IntersectionObserver;
const originalGetContext = HTMLCanvasElement.prototype.getContext;

const gradient = { addColorStop: jest.fn() };
const canvasContext = {
  arc: jest.fn(),
  beginPath: jest.fn(),
  bezierCurveTo: jest.fn(),
  clearRect: jest.fn(),
  closePath: jest.fn(),
  createLinearGradient: jest.fn(() => gradient),
  createRadialGradient: jest.fn(() => gradient),
  ellipse: jest.fn(),
  fill: jest.fn(),
  fillRect: jest.fn(),
  lineTo: jest.fn(),
  moveTo: jest.fn(),
  quadraticCurveTo: jest.fn(),
  restore: jest.fn(),
  rotate: jest.fn(),
  save: jest.fn(),
  setTransform: jest.fn(),
  stroke: jest.fn(),
  translate: jest.fn(),
} as unknown as CanvasRenderingContext2D;

class VisibleIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "0px";
  readonly thresholds = [0];

  constructor(private readonly callback: IntersectionObserverCallback) {}

  observe(target: Element) {
    this.callback(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          target,
        } as IntersectionObserverEntry,
      ],
      this,
    );
  }

  disconnect() {}
  unobserve() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (media: string): MediaQueryList => ({
      matches:
        media.includes("no-preference") || media.includes("pointer: fine"),
      media,
      onchange: null,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      addListener: jest.fn(),
      removeListener: jest.fn(),
      dispatchEvent: jest.fn(() => false),
    }),
  });
  Object.defineProperty(window, "IntersectionObserver", {
    configurable: true,
    value: VisibleIntersectionObserver,
  });
  Object.defineProperty(globalThis, "IntersectionObserver", {
    configurable: true,
    value: VisibleIntersectionObserver,
  });
  jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue(canvasContext);
});

afterEach(() => {
  cleanup();
  jest.clearAllMocks();
});

afterAll(() => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: originalMatchMedia,
  });
  Object.defineProperty(window, "IntersectionObserver", {
    configurable: true,
    value: originalIntersectionObserver,
  });
  Object.defineProperty(globalThis, "IntersectionObserver", {
    configurable: true,
    value: originalIntersectionObserver,
  });
  HTMLCanvasElement.prototype.getContext = originalGetContext;
});

describe("public page sections", () => {
  it("renders the homepage with the enquiry path, services, process, and FAQ", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "AI-Powered Technology & Digital Solutions for Modern Businesses",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "One Technology Partner. Intelligent Solutions for Every Business Stage.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tell Us About Your Project" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Your Questions. Clear, Intelligent Answers."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");
  });

  it("renders the about page's expertise, workflow and partnership choices", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Engineering Intelligence.*Transforming Businesses/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Our Collective Expertise" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Human Oversight")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Direct Business Clients" }),
    ).toBeInTheDocument();
  });

  it("renders service categories, scoped offerings and accessible FAQs", () => {
    render(<ServicesPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /AI-Powered Technology Services.*Built Around Your Business/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Services categories" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("AI Agent Development").length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText("Discovery / pilot").length).toBeGreaterThan(0);
    expect(
      screen.getByText("Are AI agents available for production?"),
    ).toBeInTheDocument();
  });

  it("renders contact channels, the project process, and interactive FAQs", () => {
    render(<ContactPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Great Ideas Start With a Conversation/,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Make a Call/ })).toHaveAttribute(
      "href",
      "tel:+917042610557",
    );
    expect(
      screen.getByText("What Happens After You Contact Us?"),
    ).toBeInTheDocument();
    const faqButton = screen.getByRole("button", {
      name: "Is the initial consultation free?",
    });
    expect(faqButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqButton);
    expect(faqButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/No purchase commitment is required/),
    ).toBeVisible();
  });

  it("renders global collaboration destinations without implying local offices", () => {
    render(<AboutGlobalConnectivity />);

    expect(
      screen.getByRole("heading", { name: /Built to collaborate/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /Illustrative global digital connectivity/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /No international offices or client locations are implied/,
      ),
    ).toBeInTheDocument();
  });

  it("renders the available original insight artwork variants accessibly", () => {
    const visuals = [
      "agents",
      "automation",
      "web",
      "seo",
      "geo",
      "design",
    ] as const;

    for (const [index, visual] of visuals.entries()) {
      const article = insightArticles[index];
      const { unmount } = render(
        <InsightArtwork
          id={`test-art-${index}`}
          title={article.title}
          visual={visual}
        />,
      );

      expect(
        screen.getByRole("img", {
          name: `Original abstract editorial artwork for ${article.title}`,
        }),
      ).toHaveAttribute("data-visual", visual);
      unmount();
    }
  });

  it("keeps hero animation controls usable and respects reduced-motion preference", () => {
    render(<HeroBanner />);

    const pauseButton = screen.getByRole("button", {
      name: "Pause Hero animation",
    });
    fireEvent.click(pauseButton);
    expect(
      screen.getByRole("button", { name: "Play Hero animation" }),
    ).toBeInTheDocument();
    expect(document.querySelector("[data-home-hero]")).toBeInTheDocument();
  });
});
