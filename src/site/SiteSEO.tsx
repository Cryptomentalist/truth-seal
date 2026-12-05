import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { langFromPath } from "./lang";

const BASE = "https://konstelacja.org";

interface Props {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const setMeta = (attr: string, key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setLink = (rel: string, href: string, hreflang?: string) => {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(sel) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
};

const SiteSEO = ({ title, description, image = "/og/home.jpg", noindex, jsonLd }: Props) => {
  const { pathname } = useLocation();
  useEffect(() => {
    const lang = langFromPath(pathname);
    const plPath = lang === "en" ? pathname.replace(/^\/en/, "") || "/" : pathname;
    const enPath = plPath === "/" ? "/en" : `/en${plPath}`;
    const url = BASE + pathname;
    const img = image.startsWith("http") ? image : BASE + image;
    document.documentElement.lang = lang;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", img);
    setMeta("property", "og:locale", lang === "en" ? "en_GB" : "pl_PL");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", img);
    setLink("canonical", url);
    setLink("alternate", BASE + plPath, "pl");
    setLink("alternate", BASE + enPath, "en");
    setLink("alternate", BASE + plPath, "x-default");
    let ld = document.getElementById("page-jsonld");
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement("script");
        ld.id = "page-jsonld";
        ld.setAttribute("type", "application/ld+json");
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else ld?.remove();
  }, [pathname, title, description, image, noindex, jsonLd]);
  return null;
};

export default SiteSEO;
