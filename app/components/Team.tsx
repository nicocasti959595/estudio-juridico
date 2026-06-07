import { GraduationCap, BadgeCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { team } from "@/lib/content";

const credIcons = [GraduationCap, BadgeCheck];

export default function Team() {
  return (
    <section
      id="equipo"
      className="border-t border-line/50 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Equipo"
          title="Profesionales que dan la cara"
          intro="Detrás de cada caso hay un abogado responsable, con nombre y apellido, que te acompaña de principio a fin."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 4) * 0.07}>
              <article className="group flex h-full flex-col rounded-2xl border border-line/70 bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card">
                <div
                  className="grid h-[68px] w-[68px] place-items-center rounded-full hairline-gold"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 30% 0%, rgba(227,178,92,0.16), transparent 60%)",
                  }}
                  aria-hidden
                >
                  <span className="font-display text-xl text-gold">
                    {member.initials}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg leading-tight text-ink">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {member.role}
                </p>
                <p className="mt-0.5 text-xs text-muted">{member.specialty}</p>

                <p className="mt-4 text-[0.83rem] leading-relaxed text-muted">
                  {member.bio}
                </p>

                <ul className="mt-auto space-y-2 border-t border-line/60 pt-4">
                  {member.credentials.map((c, idx) => {
                    const Ico = credIcons[idx] ?? BadgeCheck;
                    return (
                      <li
                        key={c}
                        className="flex items-start gap-2.5 text-[0.78rem] leading-snug text-muted"
                      >
                        <Ico
                          className="mt-px h-4 w-4 shrink-0 text-accent/80"
                          strokeWidth={1.6}
                        />
                        {c}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
