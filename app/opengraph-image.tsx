import { ImageResponse } from "next/og";

export const alt = "Treino do Pai — app de treino feita à medida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de pré-visualização quando o link é partilhado (LinkedIn, WhatsApp, etc.). */
export default function Imagem() {
  const chips = ["Next.js", "React", "TypeScript", "Tailwind CSS", "PWA"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "white",
          background: "radial-gradient(900px 600px at 0% 0%, rgba(34,197,94,0.35), transparent 60%), #0b0f0c",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 24,
              background: "linear-gradient(135deg, #22c55e, #15803d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>Treino do Pai</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, maxWidth: 950 }}>
            Uma app de treino feita à medida para o meu pai.
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "rgba(255,255,255,0.65)" }}>
            Vídeos reais · registo de pesos · temporizador de descanso
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {chips.map((c) => (
            <div
              key={c}
              style={{ fontSize: 24, padding: "10px 22px", borderRadius: 999, background: "rgba(255,255,255,0.1)" }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
