import { Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section
      id="opiniones"
      className="border-t border-line/50 bg-surface-2/30 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Opiniones"
          title="Lo que dicen quienes confiaron en nosotros"
          intro="Historias reales de personas que atravesaron un momento difícil y encontraron respaldo."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-line/70 bg-surface/40 p-6 transition-colors duration-300 hover:border-accent/35">
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-accent/45" strokeWidth={1.4} />
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-accent text-accent"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-4 flex-1 text-[0.92rem] leading-relaxed text-ink/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-line/60 pt-4">
                  <p className="font-display text-base text-ink">{t.name}</p>
                  <p className="mt-0.5 text-xs text-accent">{t.context}</p>
                  <p className="mt-0.5 text-xs text-muted">{t.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
