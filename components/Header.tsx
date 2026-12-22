"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/constant/profile";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSolid(window.scrollY > 24));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        solid || open ? "bg-bg border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-3" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-extrabold tracking-tight">LT</span>
          <span className="label sr-only sm:not-sr-only">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="label link-line py-2 text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={btn}
          type="button"
          className="label -mr-2 px-2 py-3 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="menu"
        {...({ inert: open ? undefined : "" } as object)}
        className={`fixed inset-x-0 bottom-0 top-16 bg-bg transition-[clip-path] duration-[600ms] ease-io md:hidden ${
          open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="wrap flex h-full flex-col justify-between pb-10 pt-8">
          <ul>
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display flex items-baseline justify-between py-4 text-[clamp(2.5rem,13vw,4.5rem)]"
                >
                  {l.label}
                  <span className="label">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${profile.email}`} className="label text-ink">
            {profile.email}
          </a>
        </nav>
      </div>
    </header>
  );
}
