"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Scale, BadgeCheck, MapPin } from "lucide-react";
import Button from "./Button";
import Monogram from "./Monogram";
import { brand, hero } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

const cardRows = [
  { icon: BadgeCheck, text: "Matrícula CPACF · Abogados habilitados" },
  { icon: MapPin, text: "Sede en Recoleta, Ciudad de Buenos Aires" },
  { icon: Check, text: "Primera consulta sin cargo" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 80% at 85% -5%, rgba(227,178,92,0.20), transparent 55%), radial-gradient(90% 70% at 8% 110%, rgba(199,123,59,0.12), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-soft-light bg-grain"
          style={{ backgroundSize: "180px 180px" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left — copy */}
        <motion.div
          className="lg:col-span-7"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line/80 bg-surface/40 px-4 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(227,178,92,0.55)]" />
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance font-display text-[2.7rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4.05rem]"
          >
            {hero.titlePre}{" "}
            <span className="text-gold italic">{hero.titleHi}</span>.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button href="#contacto">
              {hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
            <Button href="#estudio" variant="ghost">
              {hero.ctaSecondary}
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted"
          >
            {hero.badges.map((b) => (
              <span key={b} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" strokeWidth={2} />
                {b}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — emblem card */}
        <motion.div
          className="relative lg:col-span-5"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
        >
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(60% 60% at 70% 20%, rgba(227,178,92,0.25), transparent 70%)",
            }}
          />

          <div className="relative rounded-3xl bg-surface/50 p-7 shadow-card backdrop-blur-md hairline-gold sm:p-8">
            <div className="flex items-center justify-between">
              <Monogram size={48} />
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-muted">
                Estudio Jurídico
              </span>
            </div>

            <div className="mt-7 flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/10">
                <Scale className="h-7 w-7 text-accent" strokeWidth={1.3} />
              </span>
              <div>
                <h2 className="font-display text-2xl leading-tight text-ink">
                  {brand.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {brand.tagline}
                </p>
              </div>
            </div>

            <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />

            <ul className="space-y-3">
              {cardRows.map((row) => (
                <li key={row.text} className="flex items-center gap-3 text-sm text-ink/90">
                  <row.icon className="h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={1.6} />
                  {row.text}
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-xl border border-line/70 bg-bg/40 px-4 py-3 text-[0.82rem] italic leading-relaxed text-muted">
              {hero.microcopy}
            </p>
          </div>

          {/* Floating chips */}
          <div className="animate-floaty pointer-events-none absolute -left-5 top-8 hidden rounded-2xl bg-surface/80 px-4 py-3 shadow-card backdrop-blur-md hairline-gold md:block">
            <p className="font-display text-2xl text-gold leading-none">18</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted">
              Años
            </p>
          </div>
          <div className="animate-floaty-slow pointer-events-none absolute -right-4 bottom-10 hidden rounded-2xl bg-surface/80 px-4 py-3 shadow-card backdrop-blur-md hairline-gold md:block">
            <p className="font-display text-2xl text-gold leading-none">+1500</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-widest text-muted">
              Casos
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
