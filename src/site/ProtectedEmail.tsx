import { useState } from "react";
import { Mail } from "lucide-react";
import { ORG } from "./content";
import { useLang } from "./lang";

interface Props {
  className?: string;
  compact?: boolean;
}

/**
 * Keeps the contact address out of the initial rendered HTML and mailto links.
 * This deters casual harvesting bots; it is not a CAPTCHA or an antivirus.
 */
const ProtectedEmail = ({ className = "", compact = false }: Props) => {
  const en = useLang() === "en";
  const [revealed, setRevealed] = useState(false);

  return (
    <span className={`inline-block ${className}`} aria-live="polite">
      {revealed ? (
        <a className="break-words underline" href={`mailto:${ORG.email}`}>
          {ORG.email}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={compact
            ? "inline-flex items-center gap-1.5 underline underline-offset-4"
            : "inline-flex max-w-full items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"}
        >
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-normal">{en ? "Show email address" : "Pokaż adres e-mail"}</span>
        </button>
      )}
      {!compact && (
        <span className="mt-2 block max-w-md text-xs leading-relaxed text-muted-foreground">
          {en
            ? "The address is revealed after a click to make automated harvesting harder."
            : "Adres odsłaniamy po kliknięciu, aby utrudnić automatyczne zbieranie go przez boty."}
        </span>
      )}
    </span>
  );
};

export default ProtectedEmail;
