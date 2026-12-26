import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ExternalLink, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang, type Lang } from "./lang";
import { ESG_LABEL, GOALS, inkOn, toolCount, toolsForGoal, type Esg, type Tool } from "./goals";

const AREAS: Esg[] = ["E", "S", "G"];

const ToolView = ({ tool, goalNo, lang }: { tool: Tool; goalNo: number; lang: Lang }) => {
  const en = lang === "en";
  const others = tool.goals.filter((n) => n !== goalNo);
  return (
    <div className="space-y-3">
      <div>
        <h4 className="break-words text-lg font-semibold leading-snug">{tool.name}</h4>
        <p className="break-words text-sm text-muted-foreground">{tool.domain}</p>
      </div>
      <p className="flex items-center gap-2 text-sm" aria-label="ESG">
        {AREAS.map((a, i) => {
          const role = tool.primary.area === a ? "primary" : tool.secondary?.area === a ? "secondary" : "none";
          return (
            <span key={a} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-muted-foreground">·</span>}
              <span
                className={
                  role === "primary"
                    ? "inline-flex h-7 w-7 items-center justify-center rounded-full bg-foreground font-bold text-background"
                    : role === "secondary"
                      ? "inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground font-semibold"
                      : "inline-flex h-7 w-7 items-center justify-center text-muted-foreground"
                }
              >
                {a}
              </span>
              <span className="sr-only">
                {role === "primary" ? (en ? "(main area)" : "(główny obszar)") : role === "secondary" ? (en ? "(supporting area)" : "(obszar uzupełniający)") : en ? "(not assigned)" : "(nie przypisano)"}
              </span>
            </span>
          );
        })}
      </p>
      <p className="text-sm">
        <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{en ? "Main area" : "Główny obszar"}</span>
        <strong>{tool.primary.area} — {ESG_LABEL[tool.primary.area][lang]}</strong>
        <span className="block text-muted-foreground">{en ? "Why: " : "Dlaczego: "}{tool.primary.why[lang]}</span>
      </p>
      {tool.secondary && (
        <p className="text-sm">
          <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{en ? "Supporting area" : "Obszar uzupełniający"}</span>
          <strong>{tool.secondary.area} — {ESG_LABEL[tool.secondary.area][lang]}</strong>
          <span className="block text-muted-foreground">{en ? "Why: " : "Dlaczego: "}{tool.secondary.why[lang]}</span>
        </p>
      )}
      <p className="text-sm">
        <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{en ? "What can you do?" : "Co możesz zrobić?"}</span>
        {tool.action[lang]}
      </p>
      {others.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {en ? "This tool also supports goals: " : "To narzędzie wspiera też cele: "}
          {others.join(", ")}
        </p>
      )}
      <Button asChild className="h-auto w-full whitespace-normal rounded-full py-2.5 text-center">
        <a href={tool.url} target="_blank" rel="noopener noreferrer">
          {tool.cta[lang]}
          <ExternalLink className="ml-2 h-4 w-4 shrink-0" aria-hidden />
          <span className="sr-only">{en ? "(opens in a new tab)" : "(otwiera się w nowej karcie)"}</span>
        </a>
      </Button>
    </div>
  );
};

const GoalCard = ({ goal, lang }: { goal: (typeof GOALS)[number]; lang: Lang }) => {
  const en = lang === "en";
  const [flipped, setFlipped] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLHeadingElement>(null);
  const touched = useRef(false);
  const tools = toolsForGoal(goal.no);
  const ink = inkOn(goal.color);
  const label = en ? "Goal" : "Cel";

  // Keep keyboard focus on the card after it turns.
  useEffect(() => {
    if (!touched.current) return;
    (flipped ? back.current : front.current)?.focus();
  }, [flipped]);

  const turn = (to: boolean) => {
    touched.current = true;
    setShowAll(false);
    setFlipped(to);
  };

  if (!flipped) {
    return (
      <li className="flex">
        <button
          ref={front}
          type="button"
          onClick={() => turn(true)}
          aria-expanded={false}
          data-testid={`goal-${goal.no}`}
          style={{ backgroundColor: goal.color, color: ink }}
          className="goal-face flex min-h-36 w-full flex-col justify-between gap-4 rounded-3xl p-5 text-left shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:min-h-60 md:p-6"
        >
          <span>
            <span className="sr-only">{label} </span>
            <span className="block text-5xl font-bold leading-none">{goal.no}</span>
            <span className="mt-3 block break-words text-lg font-semibold leading-snug">{goal.name[lang]}</span>
          </span>
          <span className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
            <span>{tools.length > 0 ? toolCount(tools.length, lang) : en ? "No tool yet" : "Brak narzędzia"}</span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCw className="h-4 w-4" aria-hidden />
              {en ? "Turn over" : "Odwróć kartę"}
            </span>
          </span>
        </button>
      </li>
    );
  }

  const shown = showAll ? tools : tools.slice(0, 1);
  return (
    <li className="flex">
      <div
        data-testid={`goal-${goal.no}-back`}
        className="goal-face flex min-h-36 w-full flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-[var(--shadow-card)] sm:min-h-60"
      >
        <div style={{ backgroundColor: goal.color, color: ink }} className="px-5 py-3">
          <h3 ref={back} tabIndex={-1} className="break-words text-base font-semibold leading-snug focus:outline-none">
            {label} {goal.no} · {goal.name[lang]}
          </h3>
        </div>
        <div className="flex flex-1 flex-col gap-4 px-5 pb-5">
          {tools.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {en ? "No tool has been added to this goal yet." : "Do tego celu nie dodano jeszcze narzędzia."}
            </p>
          ) : (
            <>
              {tools.length > 1 && (
                <p className="text-sm font-medium">
                  {en ? "Tools for this goal: " : "Narzędzia dla tego celu: "}
                  {tools.length}
                </p>
              )}
              <ul className="space-y-6">
                {shown.map((tool) => (
                  <li key={tool.id}>
                    <ToolView tool={tool} goalNo={goal.no} lang={lang} />
                  </li>
                ))}
              </ul>
              {tools.length > 1 && (
                <Button variant="outline" className="h-auto whitespace-normal rounded-full" aria-expanded={showAll} onClick={() => setShowAll((s) => !s)}>
                  {showAll ? (en ? "Show fewer" : "Pokaż mniej") : en ? `Show all tools (${tools.length})` : `Pokaż wszystkie narzędzia (${tools.length})`}
                </Button>
              )}
            </>
          )}
          <Button variant="outline" className="mt-auto h-auto whitespace-normal rounded-full" onClick={() => turn(false)}>
            <ArrowLeft className="mr-2 h-4 w-4 shrink-0" aria-hidden />
            {en ? "Back to the goal" : "Wróć do celu"}
          </Button>
        </div>
      </div>
    </li>
  );
};

const GoalsMap = () => {
  const lang = useLang();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label={lang === "en" ? "17 Sustainable Development Goals" : "17 Celów Zrównoważonego Rozwoju"}>
      {GOALS.map((goal) => (
        <GoalCard key={goal.no} goal={goal} lang={lang} />
      ))}
    </ul>
  );
};

export default GoalsMap;
