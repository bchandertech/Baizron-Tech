export type SiteValueStatus = "confirmed" | "pending";

export type SiteValue<T> = Readonly<{
  value: T | null;
  status: SiteValueStatus;
}>;

export const siteIdentity = {
  name: "Baizron Technology",
} as const;

const pendingValue = <T>(): SiteValue<T> => ({
  value: null,
  status: "pending",
});

export const siteConfig = {
  phone: pendingValue<string>(),
  email: pendingValue<string>(),
  whatsappMessage: pendingValue<string>(),
  workingHours: pendingValue<string>(),
  firstReplyTarget: pendingValue<string>(),
  retentionPeriod: pendingValue<string>(),
  demoList: pendingValue<readonly string[]>(),
  confirmedServices: pendingValue<readonly string[]>(),
  heroContentApproval: pendingValue<string>(),
} satisfies Readonly<Record<string, SiteValue<unknown>>>;

export function getConfirmedValue<T>(setting: SiteValue<T>): T | null {
  return setting.status === "confirmed" ? setting.value : null;
}

export function isLocalPreview(
  environment: NodeJS.ProcessEnv = process.env,
): boolean {
  return (
    environment.NODE_ENV === "development" ||
    (environment.DEPLOY_ENV === "local-preview" &&
      environment.NEXT_PUBLIC_LOCAL_PREVIEW === "true")
  );
}

export function getPendingSiteValues(
  config: Readonly<Record<string, SiteValue<unknown>>> = siteConfig,
): string[] {
  return Object.entries(config)
    .filter(
      ([, setting]) => setting.status === "pending" || setting.value === null,
    )
    .map(([key]) => key);
}
