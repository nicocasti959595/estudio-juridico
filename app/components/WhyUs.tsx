import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Icon } from "./Icon";
import { whyUs } from "@/lib/content";

export default function WhyUs() {
  return (
    <section className="border-t border-line/50 bg-surface-2/30 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={whyUs.eyebrow}
          title={whyUs.heading}
          intro="No se trata solo de saber de leyes. Se trata de cómo te acompañamos en el camino."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.points.map((point, i) => (
            <Reveal key={point.title} delay={(i % 4) * 0.07}>
              <div className="group h-full rounded-2xl border border-line/70 bg-surface/40 p-7 transition-colors duration-300 hover:border-accent/40">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                  <Icon name={point.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg text-ink">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {point.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
