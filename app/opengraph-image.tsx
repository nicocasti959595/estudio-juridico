import { ImageResponse } from "next/og";
import { brand } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.name} — Abogados en Buenos Aires`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(900px 500px at 85% -10%, rgba(227,178,92,0.22), transparent 60%), linear-gradient(135deg, #0A0E16 0%, #0F1722 100%)",
          color: "#F5F2EA",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 16,
              border: "1.5px solid rgba(227,178,92,0.6)",
              color: "#E3B25C",
              fontSize: 34,
              fontWeight: 600,
            }}
          >
            SI
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              letterSpacing: 6,
              fontSize: 18,
              color: "#8E97A6",
              textTransform: "uppercase",
            }}
          >
            <span style={{ fontFamily: "Arial, sans-serif" }}>
              Estudio Jurídico
            </span>
            <span style={{ color: "#E3B25C", fontFamily: "Arial, sans-serif" }}>
              Ciudad de Buenos Aires
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 78, lineHeight: 1.05 }}>
            Saavedra Iturralde
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              color: "#E3B25C",
              marginTop: 6,
            }}
          >
            &amp; Asociados
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#B7BECB",
              marginTop: 26,
              fontFamily: "Arial, sans-serif",
              maxWidth: 900,
            }}
          >
            Defendemos lo que importa. Te acompañamos en cada paso.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 20,
            color: "#8E97A6",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <span>Laboral</span>
          <span style={{ color: "#E3B25C" }}>·</span>
          <span>Familia</span>
          <span style={{ color: "#E3B25C" }}>·</span>
          <span>Sucesiones</span>
          <span style={{ color: "#E3B25C" }}>·</span>
          <span>Daños</span>
          <span style={{ color: "#E3B25C" }}>·</span>
          <span>Penal</span>
          <span style={{ color: "#E3B25C" }}>·</span>
          <span>Civil y Comercial</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
