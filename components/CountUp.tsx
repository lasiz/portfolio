"use client";
import { useEffect, useRef, useState } from "react";

/** Counts from 0 to the number inside `value` ("1,000+", "4.8") when scrolled into view. Final value is server-rendered. */
export default function CountUp({ value, duration = 900 }: { value: string; duration?: number }) {
  const m = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(m[1].replace(/,/g, ""));
    const dec = m[1].split(".")[1]?.length ?? 0;
    const comma = m[1].includes(",");
    const suffix = m[2];
    const fmt = (n: number) => (comma ? Math.round(n).toLocaleString("en-US") : n.toFixed(dec)) + suffix;
    setText(fmt(0));
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / duration);
          setText(fmt(target * (1 - Math.pow(1 - k, 4))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
