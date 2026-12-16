import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; r: number };

/** Slowly drifting points that link up when close; each point stands for one human experience. */
const Constellation = ({ day }: { day: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rgb = day ? "128,104,56" : "201,175,125";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pts: P[] = [];
    const ptr = { x: -999, y: -999 };
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(24, Math.min(90, Math.round((w * h) / 13000)));
      pts.length = 0;
      for (let i = 0; i < n; i++) {
        pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18, r: Math.random() * 1.4 + 0.6 });
      }
      if (still) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const reach = Math.min(150, w / 3);
      for (const p of pts) {
        if (!still) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},0.85)`;
        ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < reach) {
            ctx.strokeStyle = `rgba(${rgb},${0.22 * (1 - d / reach)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dp = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (dp < reach * 1.3) {
          ctx.strokeStyle = `rgba(${rgb},${0.5 * (1 - dp / (reach * 1.3))})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(ptr.x, ptr.y);
          ctx.stroke();
        }
      }
      if (!still) raf = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      ptr.x = e.clientX - b.left;
      ptr.y = e.clientY - b.top;
      if (still) draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(c);
    resize();
    if (!still) raf = requestAnimationFrame(draw);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    };
  }, [day]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
};

export default Constellation;
