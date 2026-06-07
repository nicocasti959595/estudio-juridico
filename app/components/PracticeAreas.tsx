import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Icon } from "./Icon";
import { areas } from "@/lib/content";

export default function PracticeAreas() {
  return (
    <section id="areas" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Áreas de práctica"
          title="Defendemos lo que más te importa"
          intro="Asesoramiento y representación en los principales fueros del derecho argentino. Encontrá el área de tu consulta y escribinos."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, i) => (
            <Reveal key={area.slug} delay={(i % 4) * 0.07}>
              <a
                href="#contacto"
                className="group relative flex h-full flex-col rounded-2xl border border-line/70 bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-surface hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
                    <Icon name={area.icon} className="h-6 w-6" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-muted/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.6}
                  />
                </div>

                <h3 className="mt-5 font-display text-xl text-ink">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {area.shortDesc}
                </p>

                <ul className="mt-5 space-y-2 border-t border-line/60 pt-4">
                  {area.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2.5 text-[0.82rem] leading-snug text-muted/90"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
