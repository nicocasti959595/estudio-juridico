import { trust } from "@/lib/content";

export default function TrustBar() {
  return (
    <section
      aria-label="Credenciales del estudio"
      className="border-y border-line/60 bg-surface-2/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 py-5 text-center text-[0.8rem] font-medium text-muted">
          {trust.map((t, i) => (
            <li key={t} className="inline-flex items-center gap-4">
              <span>{t}</span>
              {i < trust.length - 1 && (
                <span className="hidden h-1 w-1 rounded-full bg-accent/70 sm:inline-block" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
