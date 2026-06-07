"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? parseInt(match[2], 10) : 0;
  const suffix = match?.[3] ?? "";
  const [display, setDisplay] = useState(
    match ? `${prefix}0${suffix}` : value
  );

  useEffect(() => {
    if (!inView || !match) return;
    let raf = 0;
    let start: number | null = null;
    const duration = 1400;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(eased * target).toLocaleString("es-AR");
      setDisplay(`${prefix}${n}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, match, prefix, suffix, target]);

  return <span ref={ref}>{display}</span>;
}
