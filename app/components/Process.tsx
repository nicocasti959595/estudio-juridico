import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { process } from "@/lib/content";

export default function Process() {
  return (
    <section id="proceso" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.heading}
          intro="Un proceso claro y sin sorpresas. Sabés en todo momento dónde estás y qué sigue."
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />
          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {process.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.1}>
                <div className="flex flex-col">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-accent/40 bg-bg font-display text-xl text-gold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-lg text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
