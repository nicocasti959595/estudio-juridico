"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "./Button";
import { faq } from "@/lib/content";
import { waLink } from "@/lib/wa";
import { EASE_OUT } from "@/lib/motion";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="mt-5 font-display text-3xl leading-[1.1] sm:text-4xl">
              Despejamos tus dudas antes de empezar
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              ¿Tenés otra consulta puntual? Escribinos y te respondemos a la
              brevedad, sin compromiso.
            </p>
            <div className="mt-7">
              <Button href={waLink()} external>
                Hacé tu consulta
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-line/60 border-y border-line/60">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`font-display text-lg transition-colors ${
                        isOpen ? "text-accent" : "text-ink"
                      }`}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-[0.92rem] leading-relaxed text-muted">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
