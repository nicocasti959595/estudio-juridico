import type { Metadata } from "next";
import LegalPage from "@/app/components/LegalPage";
import { privacidad } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Cómo Saavedra Iturralde & Asociados trata y protege tus datos personales, conforme a la Ley 25.326.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <LegalPage title="Política de Privacidad" source={privacidad} />;
}
