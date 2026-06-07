import { Phone, Mail, MapPin } from "lucide-react";
import Monogram from "./Monogram";
import { areas, brand, contact, nav, developer } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line/60 bg-surface-2/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram size={44} />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg text-ink">
                  Saavedra Iturralde
                </span>
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-accent/80">
                  &amp; Asociados
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {brand.tagline} Estudio jurídico en la Ciudad de Buenos Aires.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} />
                {contact.addressLine} — {contact.neighborhood}, CABA
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="flex items-center gap-3 transition-colors hover:text-ink"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 break-all transition-colors hover:text-ink"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} />
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink">
              Áreas de práctica
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-muted sm:grid-cols-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <a href="#areas" className="transition-colors hover:text-accent">
                    {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink">
              Navegación
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-muted">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/privacidad" className="transition-colors hover:text-accent">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="/terminos" className="transition-colors hover:text-accent">
                  Términos y Condiciones
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-line/60 pt-6 text-xs leading-relaxed text-muted/80">
          Este sitio tiene fines informativos e institucionales. Su contenido no
          constituye asesoramiento legal ni genera una relación abogado-cliente.
          Las imágenes y datos corresponden a una presentación de demostración.
        </p>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {brand.name}. Todos los derechos reservados.
          </p>
          <p>
            Desarrollado por{" "}
            <a
              href={developer.url}
              target="_blank"
              rel="noopener"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
