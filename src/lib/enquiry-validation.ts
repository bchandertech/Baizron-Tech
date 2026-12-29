export type EnquiryContactField = "fullName" | "email" | "phone" | "consent";

export type EnquiryContactFieldErrors = Partial<
  Record<EnquiryContactField, string>
>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]+$/;

export function isValidEnquiryEmailAddress(value: string): boolean {
  return emailPattern.test(value);
}

export function validateEnquiryContactFields(
  fullName: unknown,
  email: unknown,
  phone: unknown,
  consent: unknown,
): EnquiryContactFieldErrors {
  const normalizedName = typeof fullName === "string" ? fullName.trim() : "";
  const normalizedEmail = typeof email === "string" ? email.trim() : "";
  const normalizedPhone = typeof phone === "string" ? phone.trim() : "";
  const phoneDigitCount = normalizedPhone.match(/\d/g)?.length ?? 0;
  const errors: EnquiryContactFieldErrors = {};

  if (normalizedName.length < 2 || normalizedName.length > 100) {
    errors.fullName = "Enter your full name.";
  }
  if (
    normalizedEmail.length > 254 ||
    !isValidEnquiryEmailAddress(normalizedEmail)
  ) {
    errors.email = "Enter a valid email address.";
  }
  if (
    normalizedPhone.length > 30 ||
    !phonePattern.test(normalizedPhone) ||
    phoneDigitCount < 7 ||
    phoneDigitCount > 15
  ) {
    errors.phone = "Enter a valid phone number.";
  }
  if (consent !== true) {
    errors.consent = "Please accept the privacy consent.";
  }

  return errors;
}
