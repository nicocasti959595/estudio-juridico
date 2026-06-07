import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import WhatsAppGlyph from "./WhatsAppGlyph";
import { contact } from "@/lib/content";
import { waLink } from "@/lib/wa";

const infoItems = [
  {
    icon: MapPin,
    label: "Dirección",
    value: `${contact.addressLine} — ${contact.neighborhood}, CABA`,
  },
  { icon: Phone, label: "Teléfono", value: contact.phone, href: `tel:${contact.phoneHref}` },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Clock, label: "Horario", value: contact.hours },
];

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    contact.mapsQuery
  )}&output=embed`;

  return (
    <section id="contacto" className="border-t border-line/50 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left — heading + form */}
        <div>
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="mt-5 text-balance font-display text-3xl leading-[1.1] sm:text-4xl md:text-[2.7rem]">
            {contact.heading}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            {contact.subtitle}
          </p>

          <div className="mt-9">
            <ContactForm />
          </div>
        </div>

        {/* Right — info + map */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-6">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-5 transition-colors hover:bg-[#25D366]/15"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-[#07261a]">
                <WhatsAppGlyph className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-base text-ink">
                  Escribinos por WhatsApp
                </span>
                <span className="block text-sm text-muted">
                  Respuesta rápida, de lunes a viernes
                </span>
              </span>
            </a>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {infoItems.map((it) => {
                const content = (
                  <>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <it.icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.68rem] font-semibold uppercase tracking-widest text-muted">
                        {it.label}
                      </span>
                      <span className="mt-0.5 block break-words text-sm text-ink">
                        {it.value}
                      </span>
                    </span>
                  </>
                );
                return it.href ? (
                  <a
                    key={it.label}
                    href={it.href}
                    className="flex items-start gap-3 rounded-2xl border border-line/70 bg-surface/40 p-4 transition-colors hover:border-accent/40"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={it.label}
                    className="flex items-start gap-3 rounded-2xl border border-line/70 bg-surface/40 p-4"
                  >
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="relative flex-1 overflow-hidden rounded-2xl border border-line/70">
              <iframe
                title="Ubicación del estudio en el mapa"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[260px] w-full grayscale-[0.3] [color-scheme:light]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
