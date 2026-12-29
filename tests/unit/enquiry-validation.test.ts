import { describe, expect, it } from "@jest/globals";
import {
  isValidEnquiryEmailAddress,
  validateEnquiryContactFields,
} from "@/lib/enquiry-validation";

describe("enquiry contact validation", () => {
  it("accepts normalized names, email addresses, and international phone numbers", () => {
    expect(
      validateEnquiryContactFields(
        "  Ada Lovelace  ",
        " ada@example.com ",
        "+1 (202) 555-0142",
        true,
      ),
    ).toEqual({});
    expect(isValidEnquiryEmailAddress("ada@example.co.uk")).toBe(true);
    expect(isValidEnquiryEmailAddress("ada example.com")).toBe(false);
  });

  it("rejects non-string, too-short, and oversized contact fields", () => {
    expect(validateEnquiryContactFields(null, [], 42, "true")).toEqual({
      fullName: "Enter your full name.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number.",
      consent: "Please accept the privacy consent.",
    });
    expect(
      validateEnquiryContactFields(
        "A",
        `a@${"b".repeat(250)}.com`,
        "1234567890123456",
        false,
      ),
    ).toMatchObject({
      fullName: "Enter your full name.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number.",
      consent: "Please accept the privacy consent.",
    });
  });
});
