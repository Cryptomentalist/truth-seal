// Google Consent Mode v2 (basic mode): the GA4 tag is loaded only after analytics consent.
export const GA_ID = "G-D3713XLRB6";
const KEY = "konstelacja_consent_v1";

export interface Consent {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  date: string;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean;
  }
}

export const readConsent = (): Consent | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
};

let loaded = false;

const gtag = (...args: unknown[]) => {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  if (window.gtag) window.gtag(...args);
  else window.dataLayer.push(args);
};

export const applyConsent = (c: Consent | null) => {
  const analytics = !!c?.analytics;
  const marketing = !!c?.marketing;
  window[`ga-disable-${GA_ID}`] = !analytics;
  if (!loaded && !analytics) return;
  gtag("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
  });
  if (analytics && !loaded) {
    loaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID);
  }
};

export const saveConsent = (analytics: boolean, marketing: boolean) => {
  const c: Consent = { necessary: true, analytics, marketing, date: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(c));
  applyConsent(c);
  window.dispatchEvent(new Event("consent-changed"));
  return c;
};

export const openCookieSettings = () => window.dispatchEvent(new Event("open-cookie-settings"));
