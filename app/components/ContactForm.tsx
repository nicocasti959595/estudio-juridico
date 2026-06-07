"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import WhatsAppGlyph from "./WhatsAppGlyph";
import { areas, brand, contact } from "@/lib/content";

const inputBase =
  "w-full rounded-xl border border-line/80 bg-bg/50 px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20";

export default function ContactForm() {
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot anti-spam
    if ((data.get("empresa") as string)?.trim()) return;

    if (!consent) {
      setError("Para continuar, necesitamos tu consentimiento.");
      return;
    }
    setError(null);

    const nombre = (data.get("nombre") as string)?.trim();
    const area = (data.get("area") as string) || "Consulta general";
    const contacto = (data.get("contacto") as string)?.trim();
    const mensaje = (data.get("mensaje") as string)?.trim();

    const msg = [
      `Hola ${brand.short}, soy ${nombre || "(sin nombre)"}.`,
      `Quiero consultar por: ${area}.`,
      mensaje ? `Detalle: ${mensaje}` : "",
      contacto ? `Mi contacto: ${contacto}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-xs font-medium text-muted">
            Nombre y apellido
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            autoComplete="name"
            placeholder="Tu nombre"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor="contacto" className="mb-1.5 block text-xs font-medium text-muted">
            Teléfono o email
          </label>
          <input
            id="contacto"
            name="contacto"
            type="text"
            required
            placeholder="Cómo te contactamos"
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label htmlFor="area" className="mb-1.5 block text-xs font-medium text-muted">
          Área de tu consulta
        </label>
        <select id="area" name="area" className={`${inputBase} appearance-none`} defaultValue="">
          <option value="" disabled>
            Elegí un área
          </option>
          {areas.map((a) => (
            <option key={a.slug} value={a.title} className="bg-surface text-ink">
              {a.title}
            </option>
          ))}
          <option value="Otra consulta" className="bg-surface text-ink">
            Otra consulta
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-1.5 block text-xs font-medium text-muted">
          Contanos brevemente tu caso
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          placeholder="Escribí lo que quieras compartir..."
          className={`${inputBase} resize-none`}
        />
      </div>

      {/* Honeypot */}
      <div className="absolute left-[-9999px]" aria-hidden>
        <label>
          No completar
          <input name="empresa" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-accent"
        />
        <span>
          Acepto ser contactado/a y el tratamiento de mis datos según la{" "}
          <a href="/privacidad" className="text-accent underline underline-offset-2">
            Política de Privacidad
          </a>
          . El envío no genera relación abogado-cliente.
        </span>
      </label>

      {error && <p className="text-xs text-accent-2">{error}</p>}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#1a1206] transition-all duration-300 hover:bg-[#edc070] hover:-translate-y-0.5 sm:w-auto"
      >
        <WhatsAppGlyph className="h-4 w-4" />
        Enviar consulta por WhatsApp
        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
      </button>
      <p className="text-[0.7rem] text-muted/70">
        Se abrirá WhatsApp con tu mensaje listo para enviar.
      </p>
    </form>
  );
}
