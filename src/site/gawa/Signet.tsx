// GAWA signet: a constellation tracing the letter G; four larger stars stand for the four letters.
const R = 34;
const ANGLES = [-50, -95, -140, 175, 130, 85, 40, 0];
const PTS: [number, number][] = [
  ...ANGLES.map((d): [number, number] => {
    const r = (d * Math.PI) / 180;
    return [50 + R * Math.cos(r), 50 + R * Math.sin(r)];
  }),
  [66, 50],
  [50, 50],
];
const BIG = new Set([0, 3, 5, 9]);

export const Signet = ({ className = "h-12 w-12" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
    <polyline points={PTS.map((p) => p.join(",")).join(" ")} fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
    {PTS.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={BIG.has(i) ? 3.4 : 1.8} fill="currentColor" />
    ))}
  </svg>
);

export const Wordmark = ({ small }: { small?: boolean }) => (
  <span className="inline-flex flex-col items-center leading-none">
    <span className={`gawa-serif font-medium tracking-[0.45em] ${small ? "text-xl" : "text-3xl"}`} style={{ marginRight: "-0.45em" }}>GAWA</span>
    <span className={`mt-1.5 tracking-[0.6em] text-muted-foreground ${small ? "text-[8px]" : "text-[10px]"}`} style={{ marginRight: "-0.6em" }}>CLUB</span>
  </span>
);

export const MemberCard = ({ name, memberNo, label }: { name: string; memberNo: string; label: string }) => (
  <div className="gawa-card-face relative mx-auto aspect-[1.586] w-full max-w-sm overflow-hidden rounded-2xl border p-6 text-left">
    <div className="flex items-start justify-between text-[hsl(39_41%_64%)]">
      <Signet className="h-12 w-12" />
      <div className="text-right">
        <p className="gawa-serif text-2xl tracking-[0.4em]" style={{ marginRight: "-0.4em" }}>GAWA</p>
        <p className="mt-1 text-[9px] tracking-[0.55em] opacity-70" style={{ marginRight: "-0.55em" }}>CLUB</p>
      </div>
    </div>
    <div className="absolute inset-x-6 bottom-6">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[hsl(214_9%_68%)]">{label}</p>
      <p className="gawa-serif mt-1 break-words text-xl text-[hsl(40_36%_95%)]">{name}</p>
      <p className="mt-2 font-mono text-sm tracking-[0.2em] text-[hsl(39_41%_64%)]">{memberNo}</p>
    </div>
  </div>
);
