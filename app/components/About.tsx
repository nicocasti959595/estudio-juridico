import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { Icon } from "./Icon";
import { about, brand } from "@/lib/content";

export default function About() {
  return (
    <section
      id="estudio"
      className="relative border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.heading}
          align="left"
        />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-3xl font-display text-2xl font-normal italic leading-snug text-ink/90 sm:text-[1.7rem]">
            {about.lead}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Story + values */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="space-y-5 text-[0.95rem] leading-relaxed text-muted">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {about.values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-line/60 bg-surface/30 p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Icon name={v.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                      {v.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Stats panel */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-surface/50 p-8 shadow-card hairline-gold">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-accent">
                  Desde {brand.foundedYear} · Buenos Aires
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Trayectoria, criterio y trato humano puestos al servicio de
                  cada persona que confía en nosotros.
                </p>
                <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-8">
                  {about.stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-4xl text-gold sm:text-[2.7rem]">
                        <Counter value={s.value} />
                      </p>
                      <p className="mt-1.5 text-xs leading-snug text-muted">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
