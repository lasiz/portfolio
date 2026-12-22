"use client";
import { useEffect, useRef, useState } from "react";
import { canRunEffects, type Kinetic } from "@/lib/kinetic";

interface BatteryLike extends EventTarget {
  level: number;
  charging: boolean;
}

/** Draws the typographic texture the hero distorts. Decorative only. */
async function makeArt(): Promise<HTMLCanvasElement> {
  const family = getComputedStyle(document.body).fontFamily;
  await document.fonts.load(`800 200px ${family}`).catch(() => undefined);
  const S = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d")!;
  x.fillStyle = "#0b0b0a";
  x.fillRect(0, 0, S, S);
  x.lineJoin = "round";
  x.textBaseline = "alphabetic";
  const rows = ["WEB", "MOBILE", "CHROME", "BOTS"];
  const rowH = S / rows.length;
  rows.forEach((w, i) => {
    // Fit an integer number of "WORD  " units into exactly one texture width so the row tiles seamlessly.
    x.font = `800 ${rowH * 0.86}px ${family}`;
    const unit = x.measureText(`${w}  `).width;
    const n = Math.max(1, Math.round(S / unit));
    const size = rowH * 0.86 * (S / n / unit);
    x.font = `800 ${Math.min(size, rowH * 1.05)}px ${family}`;
    const step = S / n;
    for (let j = -1; j <= n; j++) {
      const px = j * step;
      x.lineWidth = 3;
      x.strokeStyle = "rgba(236,235,228,0.26)";
      x.strokeText(w, px, rowH * i + rowH * 0.86);
      if (i === 1) {
        x.fillStyle = "rgba(255,45,85,0.5)";
        x.fillText(w, px, rowH * i + rowH * 0.86);
      }
    }
  });
  return c;
}

export default function HeroStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el || !canRunEffects()) return;
    let k: Kinetic | null = null;
    let off = () => {};
    let cancelled = false;

    const start = async () => {
      try {
        const [{ Kinetic }, art] = await Promise.all([import("@/lib/kinetic"), makeArt()]);
        // Yield between heavy steps so no single task blocks input.
        await new Promise((r) => setTimeout(r, 50));
        if (cancelled) return;
        const blank = document.createElement("canvas");
        blank.width = blank.height = 4;
        const b = blank.getContext("2d")!;
        b.fillStyle = "#0b0b0a";
        b.fillRect(0, 0, 4, 4);
        const small = window.matchMedia("(max-width: 767px)").matches;
        k = new Kinetic({ canvas: el, sources: [blank, art], amp: small ? 0.7 : 1, maxDpr: small ? 1 : 1.5, marquee: 0.03, fps: 60, onFail: () => setReady(false) });
        // 60 fps normally, 30 fps only when the battery is below 20% and not charging (Battery API, Chromium only).
        const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryLike> };
        nav.getBattery?.().then((b) => {
          if (cancelled) return;
          const apply = () => k?.setFps(b.level < 0.2 && !b.charging ? 30 : 60);
          apply();
          b.addEventListener("levelchange", apply);
          b.addEventListener("chargingchange", apply);
          const prev = off;
          off = () => {
            prev();
            b.removeEventListener("levelchange", apply);
            b.removeEventListener("chargingchange", apply);
          };
        }).catch(() => undefined);
        await new Promise((r) => setTimeout(r, 50));
        if (cancelled) return;
        setReady(true);
        k.go(1, 1);

        const host = el.parentElement!;
        const move = (e: PointerEvent) => k?.pointer(e.clientX, e.clientY);
        host.addEventListener("pointermove", move, { passive: true });
        host.addEventListener("pointerdown", move, { passive: true });
        off = () => {
          host.removeEventListener("pointermove", move);
          host.removeEventListener("pointerdown", move);
        };
      } catch {
        setReady(false);
      }
    };

    // Never compete with first paint: start once the browser is idle.
    const ric = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 600));
    const id = ric(() => void start(), { timeout: 2500 });

    return () => {
      cancelled = true;
      (window.cancelIdleCallback ?? clearTimeout)(id as number);
      off();
      k?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full transition-opacity duration-[900ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
