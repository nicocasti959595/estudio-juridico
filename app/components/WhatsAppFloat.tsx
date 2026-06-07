"use client";

import { motion } from "framer-motion";
import WhatsAppGlyph from "./WhatsAppGlyph";
import { waLink } from "@/lib/wa";
import { EASE_OUT } from "@/lib/motion";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-[#07261a] shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] sm:bottom-6 sm:right-6"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: EASE_OUT }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
    >
      <span className="relative grid h-8 w-8 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
        <WhatsAppGlyph className="relative h-7 w-7" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:opacity-100">
        Consultá ahora
      </span>
    </motion.a>
  );
}
