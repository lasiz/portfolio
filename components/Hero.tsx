import HeroStage from "./HeroStage";
import { profile } from "@/constant/profile";


export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Static fallback: a quiet grid. The WebGL layer fades in above it when available. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(236,235,228,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,235,228,0.06)_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div className="absolute inset-0 -z-10">
        <HeroStage />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(to_top,#0b0b0a_8%,rgba(11,11,10,0.55)_45%,rgba(11,11,10,0.2)_100%)]"
      />

      <div className="wrap relative flex flex-1 flex-col justify-end pb-8 pt-28 md:pb-12">
        <p className="label fade-in mb-6 flex items-center gap-3 text-ink" style={{ "--d": 0 } as React.CSSProperties}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-signal" />
          </span>
          Open to work · {profile.location}
        </p>

        <h1 className="display text-[21.5vw] md:text-[min(16vw,26vh,18rem)]">
          <span className="line">
            <span style={{ "--d": 0 } as React.CSSProperties}>Laziz</span>
          </span>
          <span className="line">
            <span style={{ "--d": 1 } as React.CSSProperties}>Tojiboyev</span>
          </span>
          <span className="sr-only"> — {profile.jobTitle}</span>
        </h1>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="fade-in md:col-span-7" style={{ "--d": 3 } as React.CSSProperties}>
            <p className="max-w-[22ch] text-[clamp(1.5rem,5.6vw,2.6rem)] font-medium leading-[1.05] tracking-tight">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-mute md:text-lg">
              React, Node.js, FastAPI and Flutter, with ML in the stack: face recognition today, AI-assisted workflows every day. A learning platform, a Chrome extension and two Telegram products, shipped.
            </p>
          </div>

          <div className="fade-in flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end" style={{ "--d": 4 } as React.CSSProperties}>
            <a
              href="#work"
              className="group flex items-center justify-between gap-6 bg-ink px-6 py-4 text-sm font-semibold uppercase tracking-wider text-bg transition-colors duration-200 hover:bg-signal sm:justify-center"
            >
              Selected work <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="flex items-center justify-between gap-6 border border-line px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-colors duration-200 hover:border-ink sm:justify-center"
            >
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="label mt-10 flex justify-between border-t border-line pt-4">
          <span>{profile.jobTitle}</span>
          <span>Since {profile.experienceSince}</span>
        </div>
      </div>
    </section>
  );
}
