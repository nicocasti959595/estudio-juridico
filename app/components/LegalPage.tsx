import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Monogram from "./Monogram";
import Markdown from "./Markdown";
import Footer from "./Footer";

export default function LegalPage({
  title,
  source,
}: {
  title: string;
  source: string;
}) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.6rem] max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Inicio">
            <Monogram size={42} />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] text-ink">
                Saavedra Iturralde
              </span>
              <span className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-accent/80">
                &amp; Asociados
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
        <span className="eyebrow">Información legal</span>
        <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          {title} de Saavedra Iturralde &amp; Asociados.
        </p>

        <div className="mt-10">
          <Markdown source={source} />
        </div>

        <div className="mt-12 border-t border-line/60 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            Volver al inicio
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
