import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import SiteSEO from "../SiteSEO";
import { lp, useLang, type Lang } from "../lang";
import GawaShell, { useGawaDay } from "../gawa/Shell";
import Constellation from "../gawa/Constellation";
import { MemberCard, Signet, Wordmark } from "../gawa/Signet";
import {
  CREED, CYCLE, ECOSYSTEM, FINALE, FOUNDER, GAWA_APPLY_PATH, GAWA_MEMBER_PATH, LETTERS, MANIFESTO, MEANINGS, MODULES, MOTTO, PILLARS, SAMPLE_THOUGHT, SEO, STEPS, THOUGHTS, TRIAD,
} from "../gawa/content";

const Hero = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const day = useGawaDay();
  const [thought, setThought] = useState(0);
  const last = useRef(0);
  const next = () => {
    const now = Date.now();
    if (now - last.current < 2600) return;
    last.current = now;
    setThought((t) => (t + 1) % THOUGHTS.length);
  };
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden px-5 py-24 text-center" onPointerMove={next} onPointerDown={next}>
      <Constellation day={day} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--background)/0.85)_0%,hsl(var(--background)/0.35)_55%,transparent_100%)]" />
      <div className="relative mx-auto max-w-3xl">
        <Signet className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-8 break-words text-5xl leading-none tracking-[0.3em] sm:text-7xl" style={{ paddingLeft: "0.3em" }}>GAWA</h1>
        <p className="mt-3 text-xs tracking-[0.7em] text-muted-foreground" style={{ paddingLeft: "0.7em" }}>CLUB</p>
        <p className="gawa-serif mt-8 text-xl text-primary sm:text-2xl">Gentlemen’s Agreement. Women’s Alliance.</p>
        <p className="gawa-serif mx-auto mt-8 max-w-2xl break-words text-3xl italic leading-tight sm:text-5xl">
          {en ? "What if you could learn from a thousand lives?" : "A gdyby można było czerpać z doświadczeń tysiąca istnień?"}
        </p>
        <p className="mt-8 text-[11px] uppercase leading-loose tracking-[0.3em] text-muted-foreground">
          Collective Intelligence · Collective Consciousness · Human Legacy
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#filozofia" className="gawa-btn w-full sm:w-auto">{en ? "Explore the Collective" : "Poznaj społeczność"}</a>
          <Link to={lp(lang, GAWA_APPLY_PATH)} className="gawa-btn gawa-btn-solid w-full sm:w-auto">{en ? "Apply for Membership" : "Aplikuj do klubu"}</Link>
          <Link to={lp(lang, GAWA_MEMBER_PATH)} className="gawa-btn w-full sm:w-auto">{en ? "Enter the Club" : "Wejdź do klubu"}</Link>
        </div>
        <p key={thought} className="gawa-serif mt-12 min-h-[2rem] gawa-fade text-lg italic text-primary/90" aria-hidden="true">
          {THOUGHTS[thought][lang]}
        </p>
      </div>
    </section>
  );
};

const Meaning = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const [shown, setShown] = useState(0);
  return (
    <section className="border-t border-border">
      <div className="gawa-section text-center">
        <p className="gawa-eyebrow">The Meaning of GAWA</p>
        <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "One name. Two meanings." : "Jedna nazwa. Dwa znaczenia."}</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          {en ? "Choose the letters one by one to reveal both meanings." : "Wybieraj litery po kolei, aby odsłonić oba znaczenia."}
        </p>
        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-4 gap-2 sm:gap-6">
          {LETTERS.map((l, i) => {
            const open = i < shown;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setShown(open && shown === i + 1 ? i : i + 1)}
                aria-expanded={open}
                aria-label={`${l.letter}: ${l.first} / ${l.second}`}
                className="group flex flex-col items-center rounded-2xl border border-transparent px-1 py-4 transition-colors hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className={`gawa-serif text-6xl leading-none transition-colors sm:text-8xl ${open ? "text-primary" : "text-foreground/50 group-hover:text-foreground"}`}>{l.letter}</span>
                <span className={`mt-4 min-h-[3.25rem] text-[11px] leading-relaxed transition-opacity duration-700 sm:text-sm ${open ? "opacity-100" : "opacity-0"}`}>
                  <span className="block break-words">{l.first}</span>
                  <span className="block break-words text-primary">{l.second}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-14 grid gap-6 text-left md:grid-cols-2">
          {MEANINGS.map((m) => (
            <article key={m.title} className="rounded-3xl border border-border bg-card p-7 md:p-9">
              <p className="gawa-eyebrow">{m.tag[lang]}</p>
              <h3 className="mt-4 break-words text-2xl leading-snug sm:text-3xl">{m.title}</h3>
              <p className="gawa-serif mt-1 text-lg italic text-muted-foreground">{m.sub[lang]}</p>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {m.points.map((p) => <li key={p.en}>{p[lang]}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-16 space-y-2">
          {CREED.map((c) => <p key={c.en} className="gawa-serif text-2xl sm:text-3xl">{c[lang]}</p>)}
        </div>
      </div>
    </section>
  );
};

const Philosophy = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <section id="filozofia" className="scroll-mt-20 border-t border-border">
      <div className="gawa-section max-w-3xl text-center">
        <p className="gawa-eyebrow">Our Philosophy</p>
        <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "One life. A thousand experiences." : "Jedno życie. Tysiąc doświadczeń."}</h2>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
          {en
            ? "GAWA Club is a private club of people who understand the value of a word given, of experience, discretion, reciprocity and responsibility. Its central resource is human experience."
            : "GAWA Club to prywatny klub ludzi, którzy rozumieją wartość słowa, doświadczenia, dyskrecji, wzajemności i odpowiedzialności. Jego centralnym zasobem jest ludzkie doświadczenie."}
        </p>
        <div className="gawa-rule my-12" />
        <div className="space-y-6">
          {MANIFESTO.map((m) => <p key={m.en} className="gawa-serif text-xl leading-relaxed sm:text-2xl">{m[lang]}</p>)}
        </div>
        <div className="gawa-rule my-12" />
        <div className="space-y-1">
          {TRIAD.map((m) => <p key={m.en} className="gawa-serif text-2xl italic text-primary sm:text-3xl">{m[lang]}</p>)}
        </div>
      </div>
    </section>
  );
};

const NODES = PILLARS.map((_, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { x: 50 + 40 * Math.cos(a), y: 50 + 40 * Math.sin(a) };
});

const Pillars = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const [active, setActive] = useState(0);
  const p = PILLARS[active];
  return (
    <section className="border-t border-border">
      <div className="gawa-section">
        <div className="text-center">
          <p className="gawa-eyebrow">The Five Pillars</p>
          <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "Five pillars, one constellation" : "Pięć filarów, jedna konstelacja"}</h2>
        </div>
        <div className="mt-14 grid items-center gap-12 md:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-primary" aria-hidden="true">
              {NODES.map((a, i) => NODES.slice(i + 1).map((b, j) => {
                const k = i + 1 + j;
                const hot = i === active || k === active;
                return <line key={`${i}-${k}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeWidth={hot ? 0.5 : 0.25} opacity={hot ? 0.9 : 0.35} />;
              }))}
            </svg>
            {PILLARS.map((pl, i) => (
              <button
                key={pl.no}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`${pl.no}. ${pl.name[lang]}`}
                style={{ left: `${NODES[i].x}%`, top: `${NODES[i].y}%` }}
                className={`gawa-serif absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${i === active ? "scale-110 border-primary bg-primary text-primary-foreground" : "border-primary/50 bg-background text-primary hover:border-primary"}`}
              >
                {pl.no}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <p className="gawa-eyebrow">{p.no} · {p.alt[lang]}</p>
            <h3 className="mt-3 break-words text-3xl sm:text-4xl">{p.name[lang]}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{p.text[lang]}</p>
            <div className="mt-6 border-l border-primary/60 pl-5">
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{en ? "For example" : "Na przykład"}</p>
              <p className="gawa-serif mt-2 text-lg italic leading-relaxed">{p.story[lang]}</p>
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{en ? "In the club" : "W klubie"}</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {p.inClub.map((f) => <li key={f.en} className="flex gap-3"><span className="text-primary">—</span>{f[lang]}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <section className="border-t border-border">
      <div className="gawa-section">
        <div className="text-center">
          <p className="gawa-eyebrow">How It Works</p>
          <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "The wisdom cycle" : "Obieg mądrości"}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {en
              ? "One person’s experience helps another decide — and the outcome of that decision enriches the memory we share. Every new experience can begin the cycle again."
              : "Doświadczenie jednej osoby pomaga kolejnej podjąć decyzję — a jej rezultat wzbogaca wspólną pamięć. Każde nowe doświadczenie może rozpocząć kolejny cykl."}
          </p>
        </div>
        <ol className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-3">
          {CYCLE.map((c, i) => (
            <li key={c.en} className="flex items-center gap-3">
              <span className={`gawa-serif rounded-full border px-4 py-1.5 text-lg ${i === CYCLE.length - 1 ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c[lang]}</span>
              {i < CYCLE.length - 1 && <span className="text-primary" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Modules = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <section className="border-t border-border">
      <div className="gawa-section">
        <div className="text-center">
          <p className="gawa-eyebrow">{en ? "Inside the club" : "Wnętrze klubu"}</p>
          <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "A private library of human experience" : "Prywatna biblioteka ludzkich doświadczeń"}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {en ? "We are opening the club room by room. These are being prepared for the first members." : "Otwieramy klub pokój po pokoju. Te przestrzenie przygotowujemy dla pierwszych członków."}
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {MODULES.map((m) => (
            <li key={m.name} className="bg-card p-7 sm:last:odd:col-span-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="break-words text-2xl">{m.name}</h3>
                <span className="text-[10px] uppercase tracking-[0.25em] text-primary">Coming Soon</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text[lang]}</p>
            </li>
          ))}
        </ul>
        <figure className="gawa-card-face mx-auto mt-14 max-w-xl rounded-2xl border p-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[hsl(39_41%_64%)]">GAWA Golden Thoughts · No. 000001</p>
          <blockquote className="gawa-serif mt-5 text-xl italic leading-relaxed text-[hsl(40_36%_95%)] sm:text-2xl">„{SAMPLE_THOUGHT[lang]}”</blockquote>
          <figcaption className="mt-5 text-[11px] text-[hsl(214_9%_68%)]">
            {en ? "Sample card — concept content of the project." : "Karta przykładowa — treść koncepcyjna projektu."}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

const Arrow = () => <span className="block py-2 text-center text-primary" aria-hidden="true">↓</span>;

const Ecosystem = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  const E = ECOSYSTEM;
  return (
    <section id="ekosystem" className="scroll-mt-20 border-t border-border">
      <div className="gawa-section">
        <div className="text-center">
          <p className="gawa-eyebrow">The Ecosystem</p>
          <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "From Human Potential to Collective Prosperity" : "Od ludzkiego potencjału do zbiorowego dobrobytu"}</h2>
          {!en && <p className="gawa-serif mt-2 text-lg italic text-muted-foreground">From Human Potential to Collective Prosperity</p>}
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">{E.lead[lang]}</p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h3 className="text-center text-2xl sm:text-3xl">{en ? "Architecture of the ecosystem" : "Architektura ekosystemu"}</h3>
          <div className="mt-8 rounded-3xl border border-border bg-card p-5 sm:p-8">
            <div className="rounded-2xl border border-primary/60 px-4 py-4 text-center">
              <p className="break-words text-xl tracking-[0.15em] sm:text-2xl">CONSTELLATION.LOVE</p>
            </div>
            <Arrow />
            <div className="rounded-2xl border border-primary bg-primary px-4 py-4 text-center text-primary-foreground">
              <p className="gawa-serif break-words text-xl sm:text-2xl">LOVE AI Venture Integrator</p>
              <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.2em]">Powered by Collective Intelligence &amp; Collective Consciousness</p>
            </div>
            <Arrow />
            <ul className="grid gap-3 sm:grid-cols-3">
              {E.branches.map((b) => (
                <li key={b.name} className="rounded-2xl border border-border px-4 py-4 text-center">
                  <p className="gawa-serif text-xl text-primary">{b.name}</p>
                  {b.gives.map((g) => <p key={g.en} className="mt-1 break-words text-sm text-muted-foreground">{g[lang]}</p>)}
                </li>
              ))}
            </ul>
            {E.flow.map((f) => (
              <div key={f.en}>
                <Arrow />
                <div className="rounded-2xl border border-border px-4 py-3 text-center">
                  <p className="gawa-serif break-words text-xl">{f[lang]}</p>
                </div>
              </div>
            ))}
            <p className="mt-5 text-center text-sm text-primary"><span aria-hidden="true">↺ </span>{E.loop[lang]}</p>
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="break-words text-2xl sm:text-3xl">{en ? "How would this mechanism work?" : "Jak działałby ten mechanizm?"}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{en ? "Imagine six people joining GAWA Club." : "Wyobraź sobie, że do GAWA Club dołącza sześć osób."}</p>
            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              <div className="flex justify-between gap-4 py-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <dt>{en ? "Member" : "Członek"}</dt>
                <dd className="text-right">{en ? "Resource brought" : "Wnoszony zasób"}</dd>
              </div>
              {E.members.map((m) => (
                <div key={m.who.en} className="flex justify-between gap-4 py-3">
                  <dt className="gawa-serif break-words text-lg">{m.who[lang]}</dt>
                  <dd className="break-words text-right text-muted-foreground">{m.brings[lang]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">{en ? "An illustrative example, not real members." : "Przykład poglądowy, nie rzeczywiści członkowie."}</p>
          </div>
          <ol className="space-y-5">
            {E.mechanism.map((m, i) => (
              <li key={m.name} className="flex gap-5">
                <span className="gawa-serif text-2xl text-primary">0{i + 1}</span>
                <p className="text-sm leading-relaxed text-muted-foreground"><span className="gawa-serif text-lg text-foreground">{m.name}</span> {m.text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>

        <article className="mt-20 rounded-3xl border border-border bg-card p-7 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="break-words text-3xl sm:text-4xl">GAWA Venture Discovery</h3>
            <span className="text-[10px] uppercase tracking-[0.25em] text-primary">Coming Soon</span>
          </div>
          <p className="gawa-serif mt-2 text-xl italic text-primary">From Conversation to Creation</p>
          {!en && <p className="gawa-serif text-lg italic text-muted-foreground">Od rozmowy do powstania przedsiębiorstwa.</p>}
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{E.discovery.intro[lang]}</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {E.discovery.finds.map((f) => <li key={f.en} className="flex gap-3"><span className="text-primary">—</span><span className="break-words">{f[lang]}</span></li>)}
          </ul>
          <p className="mt-6 border-l border-primary/60 pl-5 text-sm leading-relaxed">{E.discovery.consent[lang]}</p>
        </article>

        <div className="mx-auto mt-20 max-w-3xl">
          <h3 className="text-center text-2xl sm:text-3xl">{en ? "The economic model" : "Model ekonomiczny"}</h3>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {E.economies.map((e) => (
              <div key={e.level} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                <dt className="gawa-serif break-words text-xl text-primary">{e.level}</dt>
                <dd className="break-words text-sm leading-relaxed text-muted-foreground sm:self-center">{e.economy[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto mt-20 max-w-3xl text-center">
          <blockquote className="gawa-serif break-words text-2xl italic leading-relaxed sm:text-3xl">„{E.principle[lang]}”</blockquote>
          <div className="gawa-rule my-10" />
          <div className="space-y-1">
            {E.closing.map((c) => <p key={c.en} className="gawa-serif text-xl text-primary sm:text-2xl">{c[lang]}</p>)}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">{E.architect[lang]}</p>
        </div>
      </div>
    </section>
  );
};

const Membership = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <section className="border-t border-border">
      <div className="gawa-section">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="gawa-eyebrow">Membership</p>
            <h2 className="mt-4 break-words text-4xl sm:text-5xl">{en ? "By application, referral or invitation" : "Przez aplikację, rekomendację lub zaproszenie"}</h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title.en} className="flex gap-5">
                  <span className="gawa-serif text-2xl text-primary">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl">{s.title[lang]}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text[lang]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to={lp(lang, GAWA_APPLY_PATH)} className="gawa-btn gawa-btn-solid mt-10">{en ? "Request an Invitation" : "Poproś o zaproszenie"}</Link>
          </div>
          <div>
            <MemberCard name={en ? "Your name" : "Twoje imię i nazwisko"} memberNo="GAWA-0000" label={en ? "Member" : "Członek klubu"} />
            <p className="mt-4 text-center text-xs text-muted-foreground">{en ? "Sample of the digital club card." : "Wzór cyfrowej karty klubowej."}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Founder = ({ lang }: { lang: Lang }) => (
  <section className="border-t border-border">
    <div className="gawa-section max-w-3xl text-center">
      <p className="gawa-eyebrow">Founder</p>
      <h2 className="mt-4 break-words text-4xl sm:text-5xl">{FOUNDER.name}</h2>
      <p className="mt-2 text-sm tracking-wide text-primary">{FOUNDER.role}</p>
      <p className="gawa-serif mt-6 text-xl italic leading-relaxed">{FOUNDER.titles[lang]}</p>
      <div className="mt-6 space-y-4 text-left leading-relaxed text-muted-foreground sm:text-center">
        {FOUNDER.bio.map((b) => <p key={b.en}>{b[lang]}</p>)}
      </div>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={FOUNDER.site} target="_blank" rel="noopener noreferrer" className="gawa-btn w-full sm:w-auto">ada-margo.com</a>
        <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="gawa-btn w-full sm:w-auto">LinkedIn</a>
      </div>
      <p className="gawa-serif mt-8 text-lg italic text-muted-foreground">A concept by Ada S. Margo Marglewska.</p>
    </div>
  </section>
);

const Finale = ({ lang }: { lang: Lang }) => {
  const en = lang === "en";
  return (
    <section className="border-t border-border">
      <div className="gawa-section max-w-3xl text-center">
        <p className="gawa-serif break-words text-3xl italic leading-snug sm:text-5xl">{FINALE.lead[lang]}</p>
        <div className="mt-10 space-y-1">
          {FINALE.lines.map((l) => <p key={l.en} className="gawa-serif text-2xl text-primary">{l[lang]}</p>)}
        </div>
        <Link to={lp(lang, GAWA_APPLY_PATH)} className="gawa-btn gawa-btn-solid mt-10">{en ? "Request an Invitation" : "Poproś o zaproszenie"}</Link>
        <div className="gawa-rule my-14" />
        <Wordmark />
        <p className="mt-6 text-xs leading-loose text-muted-foreground">
          Gentlemen’s Agreement. Women’s Alliance.<br />Global Alliance for Wisdom &amp; Awareness.<br />The Bank of Human Wisdom.
        </p>
        <div className="mt-6 space-y-0.5 text-xs text-muted-foreground">
          {MOTTO.map((m) => <p key={m.en}>{m[lang]}</p>)}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © 2026 Ada S. Margo Marglewska · Founder &amp; Concept Author · All rights reserved.
        </p>
      </div>
    </section>
  );
};

const GawaPage = () => {
  const lang = useLang();
  return (
    <GawaShell>
      <SiteSEO title={SEO.title} description={SEO.description[lang]} />
      <Hero lang={lang} />
      <Philosophy lang={lang} />
      <Meaning lang={lang} />
      <Pillars lang={lang} />
      <HowItWorks lang={lang} />
      <Modules lang={lang} />
      <Ecosystem lang={lang} />
      <Membership lang={lang} />
      <Founder lang={lang} />
      <Finale lang={lang} />
    </GawaShell>
  );
};

export default GawaPage;
