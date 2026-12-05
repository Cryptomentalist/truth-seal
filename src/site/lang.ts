import { useLocation } from "react-router-dom";

export type Lang = "pl" | "en";

export const langFromPath = (pathname: string): Lang =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pl";

export const useLang = (): Lang => langFromPath(useLocation().pathname);

/** Build a localized path from a Polish path ("/oferta" → "/en/oferta"). */
export const lp = (lang: Lang, path: string) =>
  lang === "en" ? (path === "/" ? "/en" : `/en${path}`) : path;

/** Path of the same page in the other language. */
export const otherLangPath = (pathname: string) => {
  if (langFromPath(pathname) === "en") {
    const rest = pathname.replace(/^\/en/, "");
    return rest || "/";
  }
  return pathname === "/" ? "/en" : `/en${pathname}`;
};

export const t = <T,>(lang: Lang, v: { pl: T; en: T }) => v[lang];
