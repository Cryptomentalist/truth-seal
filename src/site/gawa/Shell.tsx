import { createContext, useContext, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "../lang";

const DayContext = createContext(false);
export const useGawaDay = () => useContext(DayContext);

const KEY = "gawa-day";

/** Wraps every GAWA Club screen in the club's own look, with a light/dark switch. */
const GawaShell = ({ children }: { children: ReactNode }) => {
  const en = useLang() === "en";
  const [day, setDay] = useState(() => {
    try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
  });
  const toggle = () => {
    const next = !day;
    setDay(next);
    try { localStorage.setItem(KEY, next ? "1" : "0"); } catch { /* private mode */ }
  };
  return (
    <DayContext.Provider value={day}>
      <div className={`gawa relative ${day ? "gawa-day" : ""}`}>
        <button
          type="button"
          onClick={toggle}
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/60 text-primary backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={day ? (en ? "Switch to dark mode" : "Włącz tryb ciemny") : en ? "Switch to light mode" : "Włącz tryb jasny"}
        >
          {day ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
        {children}
      </div>
    </DayContext.Provider>
  );
};

export default GawaShell;
