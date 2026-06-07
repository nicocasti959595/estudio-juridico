import { Scale } from "lucide-react";
import Reveal from "./Reveal";
import { Icon } from "./Icon";
import { ethical } from "@/lib/content";

export default function Ethical() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 0%, rgba(227,178,92,0.10), transparent 60%)",
        }}
      />
      <Scale
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 text-accent/[0.04]"
        strokeWidth={0.6}
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="eyebrow eyebrow-center">{ethical.eyebrow}</span>
          <p className="mx-auto mt-7 max-w-3xl text-balance font-display text-3xl font-normal leading-[1.18] text-ink sm:text-[2.6rem]">
            “{ethical.statement}”
          </p>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            {ethical.paragraph}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {ethical.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.09}>
              <div className="h-full rounded-2xl border border-line/70 bg-surface/40 p-6 text-left">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
