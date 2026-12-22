"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/constant/projects";
import type { Kinetic } from "@/lib/kinetic";
import { canRunEffects } from "@/lib/kinetic";

const shortName = (p: Project) => p.short ?? p.name.split(" ")[0];

export default function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [gl, setGl] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const k = useRef<Kinetic | null>(null);
  const cur = useRef(0);
  const down = useRef<{ x: number; y: number } | null>(null);
  const n = projects.length;

  const select = useCallback(
    (i: number) => {
      const next = (i + n) % n;
      if (next === cur.current) return;
      const dir = i >= n ? 1 : i < 0 ? -1 : i > cur.current ? 1 : -1;
      cur.current = next;
      setActive(next);
      k.current?.go(next, dir);
    },
    [n]
  );

  // Load WebGL lazily, only once the stage is close to the viewport.
  useEffect(() => {
    const host = stage.current;
    const cv = canvas.current;
    if (!host || !cv || !canRunEffects()) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        (async () => {
          try {
            const [{ Kinetic }, imgs] = await Promise.all([
              import("@/lib/kinetic"),
              Promise.all(
                projects.map(
                  (p) =>
                    new Promise<HTMLImageElement>((res, rej) => {
                      const im = new Image();
                      im.decoding = "async";
                      im.onload = () => res(im);
                      im.onerror = rej;
                      im.src = p.image;
                    })
                )
              ),
            ]);
            if (cancelled) return;
            const small = window.matchMedia("(max-width: 767px)").matches;
            const inst = new Kinetic({
              canvas: cv,
              sources: imgs,
              amp: small ? 0.75 : 1,
              maxDpr: small ? 1.25 : 1.5,
              onFail: () => setGl(false),
            });
            k.current = inst;
            if (cur.current !== 0) inst.go(cur.current, 1);
            setGl(true);
          } catch {
            setGl(false);
          }
        })();
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
      k.current?.destroy();
      k.current = null;
    };
  }, [projects]);

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (cur.current + d + n) % n;
    select(cur.current + d);
    (e.currentTarget.querySelectorAll("button")[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div className="proj-stage lg:col-span-7">
        <div
          ref={stage}
          className="relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden bg-[#111]"
          onPointerDown={(e) => {
            down.current = { x: e.clientX, y: e.clientY };
            k.current?.pointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => k.current?.pointer(e.clientX, e.clientY)}
          onPointerUp={(e) => {
            const d = down.current;
            down.current = null;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y) * 1.5) select(cur.current + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (down.current = null)}
        >
          {projects.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={p.id}
              src={p.image}
              alt={i === active ? p.imageAlt : ""}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[600ms] ease-io ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <canvas
            ref={canvas}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${gl ? "opacity-100" : "pointer-events-none opacity-0"}`}
          />
        </div>

        <div role="group" aria-label="Choose project" onKeyDown={onKey} className="mt-4 grid grid-cols-5 gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === active}
              aria-controls={`proj-${p.id}`}
              onClick={() => select(i)}
              className="relative border-t border-line pb-2 pt-3 text-left"
            >
              <span
                aria-hidden="true"
                className={`absolute -top-px left-0 h-px bg-ink transition-[width] duration-[600ms] ease-io ${i === active ? "w-full" : "w-0"}`}
              />
              <span className={`label block transition-colors duration-200 ${i === active ? "!text-ink" : ""}`}>{p.index}</span>
              <span className={`mt-1 block truncate text-[0.8rem] sm:text-sm font-medium transition-colors duration-200 ${i === active ? "text-ink" : "text-mute"}`}>
                {shortName(p)}
              </span>
            </button>
          ))}
        </div>
        <p className="label mt-4 md:hidden">Swipe the image or tap a number</p>
        <p className="sr-only" aria-live="polite">
          {projects[active].name}, project {active + 1} of {n}
        </p>
      </div>

      <div className="lg:col-span-5">
        {projects.map((p, i) => (
          <article
            key={p.id}
            id={`proj-${p.id}`}
            data-active={i === active}
            className="proj space-y-6 border-t border-line py-10 first:border-t-0 first:pt-0 data-[active=true]:animate-[fade_0.7s_var(--ease-out)_both]"
          >
            <figure className="proj-fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
            </figure>
            <header>
              <p className="label">
                {p.index} — {p.kind}
              </p>
              <h3 className="display mt-3 text-[clamp(2.6rem,10vw,5.5rem)]">{p.name}</h3>
            </header>
            <p className="max-w-[40ch] text-lg leading-snug md:text-xl">{p.summary}</p>

            <dl className="grid grid-cols-[5.5rem_1fr] gap-y-3 border-t border-line pt-5 text-sm">
              <dt className="label pt-0.5">Role</dt>
              <dd>{p.role}</dd>
              {p.result && (
                <>
                  <dt className="label pt-0.5">Result</dt>
                  <dd className="font-medium">{p.result}</dd>
                </>
              )}
              {p.status && (
                <>
                  <dt className="label pt-0.5">Status</dt>
                  <dd className="font-medium">{p.status}</dd>
                </>
              )}
              <dt className="label pt-0.5">Stack</dt>
              <dd className="font-mono text-[0.8rem] leading-relaxed">{p.stack.join(" / ")}</dd>
            </dl>

            <ul className="space-y-2 text-[0.95rem] leading-snug text-mute">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="text-signal">
                    +
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {(p.url ?? p.repo) && (
              <a
                href={(p.url ?? p.repo)!}
                target="_blank"
                rel="noopener noreferrer"
                className="rgb-hover inline-flex items-center gap-3 py-2 text-lg font-semibold"
              >
                <span className="link-line">{p.linkLabel ?? "Visit"}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
