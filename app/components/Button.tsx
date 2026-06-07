import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const sizes = "px-6 py-3.5";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-[#1a1206] shadow-[0_14px_34px_-14px_rgba(227,178,92,0.75)] hover:bg-[#edc070] hover:-translate-y-0.5",
  ghost:
    "border border-line/90 text-ink hover:border-accent/70 hover:text-accent hover:-translate-y-0.5",
  light:
    "bg-ink/5 text-ink ring-1 ring-inset ring-line hover:bg-ink/10",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`${base} ${sizes} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
