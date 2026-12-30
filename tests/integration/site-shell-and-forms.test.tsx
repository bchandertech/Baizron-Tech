import { afterEach, describe, expect, it, jest } from "@jest/globals";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/site-footer";
import { ContactEnquiryForm } from "@/components/sections/contact-enquiry-form";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { siteChannels, siteConfig } from "@/config/site";

const originalPublicEmailVisibility =
  siteChannels.publicContactVisibility.email;
const originalPhoneVisibility = siteChannels.publicContactVisibility.phone;
const originalDemoList = siteConfig.demoList.value;
const originalFetchDescriptor = Object.getOwnPropertyDescriptor(
  globalThis,
  "fetch",
);
const originalScrollYDescriptor = Object.getOwnPropertyDescriptor(
  window,
  "scrollY",
);

function installFetchMock() {
  const fetchMock = jest.fn<typeof fetch>();
  Object.defineProperty(globalThis, "fetch", {
    configurable: true,
    writable: true,
    value: fetchMock,
  });
  return fetchMock;
}

const validFields = {
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+1 202 555 0142",
};

function fillValidForm(form: HTMLFormElement) {
  for (const [name, value] of Object.entries(validFields)) {
    const control = form.elements.namedItem(name);
    if (!(control instanceof HTMLInputElement)) {
      throw new Error(`Missing enquiry input: ${name}`);
    }
    fireEvent.change(control, { target: { value } });
  }
  const consent = form.elements.namedItem("consent");
  if (!(consent instanceof HTMLInputElement)) {
    throw new Error("Missing enquiry consent checkbox.");
  }
  fireEvent.click(consent);
}

function response(body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

afterEach(() => {
  jest.restoreAllMocks();
  if (originalScrollYDescriptor) {
    Object.defineProperty(window, "scrollY", originalScrollYDescriptor);
  } else {
    Reflect.deleteProperty(window, "scrollY");
  }
  if (originalFetchDescriptor) {
    Object.defineProperty(globalThis, "fetch", originalFetchDescriptor);
  } else {
    Reflect.deleteProperty(globalThis, "fetch");
  }
  Reflect.set(
    siteChannels.publicContactVisibility,
    "email",
    originalPublicEmailVisibility,
  );
  Reflect.set(
    siteChannels.publicContactVisibility,
    "phone",
    originalPhoneVisibility,
  );
  Reflect.set(siteConfig.demoList, "value", originalDemoList);
});

describe("site navigation and footer", () => {
  it("uses the root path for home links while retaining FAQ section anchors", () => {
    render(
      <>
        <Header />
        <Footer />
      </>,
    );

    const homeLinks = screen.getAllByRole("link", {
      name: "Home",
      hidden: true,
    });
    expect(homeLinks).toHaveLength(3);
    for (const link of homeLinks) {
      expect(link).toHaveAttribute("href", "/");
    }

    const logoLinks = screen.getAllByRole("link", {
      name: "Baizron Technology",
    });
    expect(logoLinks).toHaveLength(2);
    for (const link of logoLinks) {
      expect(link).toHaveAttribute("href", "/");
    }

    const faqLinks = screen.getAllByRole("link", {
      name: "FAQs",
      hidden: true,
    });
    expect(faqLinks).toHaveLength(2);
    for (const link of faqLinks) {
      expect(link).toHaveAttribute("href", "/#faq");
    }
  });

  it("marks the active desktop destination and opens/closes the service menu", async () => {
    render(<Header activePage="services" />);

    expect(
      within(
        screen.getByRole("navigation", { name: "Primary navigation" }),
      ).getByRole("link", { name: "About Us" }),
    ).not.toHaveAttribute("aria-current");
    const serviceButton = screen.getByRole("button", { name: "Services" });
    expect(serviceButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(serviceButton);
    expect(serviceButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("link", { name: "AI Chatbot Development" }),
    ).toHaveAttribute("href", "/services#ai-engineering");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(serviceButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(serviceButton);
    fireEvent.pointerDown(document.body);
    expect(serviceButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu on Escape and after following a destination", async () => {
    const user = userEvent.setup();
    render(<Header activePage="about" />);

    const details = document.querySelector<HTMLDetailsElement>(".mobileMenu");
    const summary = document.querySelector<HTMLElement>(
      ".mobileMenu > summary",
    )!;
    expect(details).not.toBeNull();
    await user.click(summary);
    expect(details).toHaveProperty("open", true);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(details).toHaveProperty("open", false);
    expect(summary).toHaveFocus();

    await user.click(summary);
    const mobileNav = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    const privacyLink = screen.getByRole("link", {
      name: "Privacy Policy",
      hidden: true,
    });
    privacyLink.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    await user.click(privacyLink);
    expect(details).toHaveProperty("open", false);
    expect(mobileNav).toBeInTheDocument();
  });

  it("updates the sticky header on scroll and restores scroll styles on unmount", () => {
    const { unmount } = render(<Header />);
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    expect(header).not.toBeNull();

    Object.defineProperty(window, "scrollY", { configurable: true, value: 30 });
    fireEvent.scroll(window);
    expect(header).toHaveStyle("--mobile-header-height: 68px");

    unmount();
    expect(header).not.toBeInTheDocument();
  });

  it("shows only approved footer contact channels and conditionally lists demos", () => {
    Reflect.set(siteChannels.publicContactVisibility, "email", false);
    Reflect.set(siteConfig.demoList, "value", [
      {
        title: "Approved demo",
        summary: "A verified public demonstration.",
        image: "/images/homepage/ai-systems-illustration.png",
        imageAlt: "Approved demonstration",
        href: "https://example.com/demo",
      },
    ]);

    const { rerender } = render(<Footer />);
    expect(
      screen.getByRole("link", { name: /^Call Baizron Technology:/ }),
    ).toHaveAttribute("href", "tel:+917042610557");
    expect(
      screen.queryByRole("link", { name: /contact@baizron\.com/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Our Work" })).toHaveAttribute(
      "href",
      "/#work",
    );

    Reflect.set(siteChannels.publicContactVisibility, "email", true);
    rerender(<Footer />);
    expect(
      screen.getByRole("link", { name: /contact@baizron\.com/i }),
    ).toHaveAttribute("href", "mailto:contact@baizron.com");
  });
});

describe("enquiry forms", () => {
  it.each([
    { name: "homepage", create: () => <EnquiryForm /> },
    { name: "contact page", create: () => <ContactEnquiryForm /> },
  ])(
    "$name form identifies invalid fields and focuses the first error",
    async ({ create }) => {
      const fetchMock = installFetchMock();
      render(create());

      const form = document.querySelector("form");
      expect(form).not.toBeNull();
      fireEvent.submit(form!);

      expect(await screen.findAllByText("Enter your full name.")).toHaveLength(
        1,
      );
      expect(
        screen.getByText("Enter a valid email address."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Enter a valid phone number."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Please accept the privacy consent."),
      ).toBeInTheDocument();
      expect(form?.elements.namedItem("fullName")).toHaveFocus();
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it("sends a valid homepage enquiry, retains values on failure, and resets only on acceptance", async () => {
    const fetchMock = installFetchMock()
      .mockResolvedValueOnce(
        response({ message: "Please retry shortly." }, 503),
      )
      .mockResolvedValueOnce(response({ accepted: true }));
    jest
      .spyOn(crypto, "randomUUID")
      .mockReturnValueOnce("11111111-1111-4111-8111-111111111111");

    render(<EnquiryForm />);
    const form = document.querySelector("form")!;
    fillValidForm(form);

    fireEvent.submit(form);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Please retry shortly.",
    );
    expect(form.elements.namedItem("fullName")).toHaveValue("Ada Lovelace");
    const firstBody = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(firstBody).toMatchObject({
      source: "homepage",
      consent: true,
      fullName: "Ada Lovelace",
    });

    fireEvent.submit(form);
    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thank You! Enquiry Submitted Successfully.",
    );
    const secondBody = JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body));
    expect(secondBody.submissionId).toBe(firstBody.submissionId);
    expect(form.elements.namedItem("fullName")).toHaveValue("");
  });

  it("reports malformed and rejected contact responses without claiming success", async () => {
    const fetchMock = installFetchMock()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError("Invalid JSON");
        },
      } as unknown as Response)
      .mockResolvedValueOnce(
        response(
          {
            accepted: false,
            code: "idempotency_conflict",
            message: "Use a new request.",
          },
          409,
        ),
      )
      .mockResolvedValueOnce(response({ accepted: true }));
    jest
      .spyOn(crypto, "randomUUID")
      .mockReturnValueOnce("22222222-2222-4222-8222-222222222222")
      .mockReturnValueOnce("33333333-3333-4333-8333-333333333333");

    render(<ContactEnquiryForm />);
    const form = document.querySelector("form")!;
    fillValidForm(form);

    fireEvent.submit(form);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We could not submit your enquiry. Please try again.",
    );
    expect(form.elements.namedItem("email")).toHaveValue("ada@example.com");

    fireEvent.submit(form);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Use a new request.",
    );
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    const firstBody = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    const conflictBody = JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body));
    expect(firstBody.submissionId).toBe(conflictBody.submissionId);
    fireEvent.submit(form);
    await screen.findByRole("status");
    const acceptedBody = JSON.parse(String(fetchMock.mock.calls[2]?.[1]?.body));
    expect(acceptedBody.submissionId).not.toBe(conflictBody.submissionId);
    expect(acceptedBody.submissionId).toBe(
      "33333333-3333-4333-8333-333333333333",
    );
    expect(firstBody.source).toBe("contact-page");
  });
});
