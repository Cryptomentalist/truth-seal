// Only redirect buyers back to the app's own sites after payment.
const ALLOWED_HOSTS = new Set([
  "konstelacja.org",
  "www.konstelacja.org",
  "konstelacja-org.lovable.app",
  "localhost",
]);

export const isAllowedReturnUrl = (raw: string): boolean => {
  try {
    const u = new URL(raw);
    if (u.hostname === "localhost") return u.protocol === "http:" || u.protocol === "https:";
    if (u.protocol !== "https:") return false;
    return ALLOWED_HOSTS.has(u.hostname) ||
      u.hostname.endsWith(".lovable.app") && u.hostname.includes("e1090e78-7d48-47f2-8ca1-df967a438eb4") ||
      u.hostname === "e1090e78-7d48-47f2-8ca1-df967a438eb4.lovableproject.com";
  } catch {
    return false;
  }
};
