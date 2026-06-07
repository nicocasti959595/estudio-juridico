import type { Metadata } from "next";
import LegalPage from "@/app/components/LegalPage";
import { terminos } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del sitio de Saavedra Iturralde & Asociados, estudio jurídico en Buenos Aires.",
  alternates: { canonical: "/terminos" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage title="Términos y Condiciones" source={terminos} />;
}
