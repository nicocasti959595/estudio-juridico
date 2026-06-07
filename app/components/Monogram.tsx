import { brand } from "@/lib/content";

export default function Monogram({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-[10px] hairline-gold ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <span
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 0%, rgba(227,178,92,0.18), transparent 60%)",
        }}
      />
      <span
        className="font-display text-gold leading-none"
        style={{ fontSize: size * 0.4, letterSpacing: "0.02em" }}
      >
        {brand.monogram}
      </span>
    </span>
  );
}
