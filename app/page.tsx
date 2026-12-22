import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { base } from "@/lib/base";
import CountUp from "@/components/CountUp";
import { profile, stats } from "@/constant/profile";
import { projects } from "@/constant/projects";
import { experience, skills } from "@/constant/experience";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

function SectionHead({ no, title }: { no: string; title: string }) {
  return (
    <div className="mb-10 flex items-end justify-between border-b border-line pb-4 md:mb-16" data-reveal>
      <h2 className="display text-[clamp(2.4rem,9vw,6rem)]">{title}</h2>
      <span className="label pb-1">({no})</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section id="work" className="wrap py-24 md:py-40">
        <SectionHead no="01" title="Selected work" />
        <div data-reveal>
          <Projects projects={projects} />
        </div>
      </section>

      <section id="about" className="wrap py-24 md:py-40">
        <SectionHead no="02" title="About" />
        <div className="grid gap-12 lg:grid-cols-12">
          <p data-reveal className="text-[clamp(1.6rem,5.4vw,3.2rem)] font-medium leading-[1.08] tracking-tight lg:col-span-8">
            {profile.aboutText[0]}
          </p>
          <div className="space-y-10 lg:col-span-4">
            <p data-reveal className="leading-relaxed text-mute">
              {profile.aboutText[1]}
            </p>
            <dl className="space-y-4 border-t border-line pt-6 text-sm" data-reveal style={d(1)}>
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="label pt-0.5">Based</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="label pt-0.5">Studying</dt>
                <dd>{profile.education}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-2">
                <dt className="label pt-0.5">Certified</dt>
                <dd>
                  Meta Front-End Developer Specialization (2024)
                  <br />
                  freeCodeCamp Responsive Web Design (2023)
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-t border-line md:mt-24 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={d(i)} className="border-b border-line py-6 pr-4 md:border-b-0 md:py-8">
              <dt className="label order-2 mt-2">{s.label}</dt>
              <dd className="display text-[clamp(2.4rem,9vw,5rem)]">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="wrap py-24 md:py-40">
        <SectionHead no="03" title="Experience" />
        <ol>
          {experience.map((j, i) => (
            <li key={j.role} data-reveal style={d(i)} className="grid gap-4 border-b border-line py-10 first:pt-0 md:grid-cols-12 md:gap-8">
              <p className="label md:col-span-3">
                {j.period}
                {j.place && <span className="block pt-1">{j.place}</span>}
              </p>
              <div className="md:col-span-9">
                <h3 className="text-[clamp(1.6rem,4.4vw,2.8rem)] font-semibold leading-[1.05] tracking-tight">{j.role}</h3>
                <p className="mt-1 text-mute">{j.org}</p>
                <ul className="mt-6 max-w-[62ch] space-y-3 leading-snug">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="text-signal">
                        +
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="stack" className="wrap py-24 md:py-40">
        <SectionHead no="04" title="Stack" />
        <dl>
          {skills.map((g, i) => (
            <div key={g.group} data-reveal style={d(i)} className="grid gap-3 border-b border-line py-6 first:pt-0 md:grid-cols-12 md:gap-8 md:py-8">
              <dt className="label md:col-span-3 md:pt-3">{g.group}</dt>
              <dd className="text-[clamp(1.5rem,5vw,3.2rem)] font-medium leading-[1.1] tracking-tight md:col-span-9">
                {g.items.map((it, j) => (
                  <span key={it}>
                    {it}
                    {j < g.items.length - 1 && (
                      <span aria-hidden="true" className="px-[0.35em] text-signal">
                        /
                      </span>
                    )}
                    {j < g.items.length - 1 && <span className="sr-only">, </span>}{" "}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="wrap pb-24 pt-24 md:pb-40 md:pt-40">
        <SectionHead no="05" title="Contact" />
        <p data-reveal className="label mb-6">
          Got a product to ship?
        </p>
        <a
          data-reveal
          href={`mailto:${profile.email}`}
          className="rgb-hover display block break-words text-[clamp(2.4rem,17vw,11rem)] [overflow-wrap:anywhere]"
        >
          Let&rsquo;s build
          <br />
          it together<span className="text-signal">.</span>
        </a>
        <p data-reveal style={d(1)} className="mt-8 text-lg text-mute">
          {profile.email}
        </p>

        <ul data-reveal style={d(2)} className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Telegram", profile.sameAs.telegram, "@corefold"],
            ["GitHub", profile.sameAs.github, "lazizbekdev"],
            ["LinkedIn", profile.sameAs.linkedin, "in/lazizbe"],
            ["Résumé", `${base}/Laziz_Tojiboyev_CV.pdf`, "Download PDF"],
          ].map(([l, h, t]) => (
            <li key={l} className="border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0">
              <a href={h} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between px-0 py-6 sm:px-6 sm:first:pl-0">
                <span>
                  <span className="label block">{l}</span>
                  <span className="mt-1 block text-lg font-medium">{t}</span>
                </span>
                <span aria-hidden="true" className="text-xl transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
