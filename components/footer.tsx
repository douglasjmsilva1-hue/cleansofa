"use client";

const WHATSAPP_LINK =
  "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";

export function Footer() {
  return (
    <footer
      style={{
        background: "#111a14",
        color: "rgba(255,255,255,0.6)",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "1.4rem",
          fontWeight: 700,
          color: "#fff",
          marginBottom: "0.5rem",
        }}
      >
        Clean<span style={{ color: "#b8904a" }}>Sofa</span> Algarve
      </div>
      <div style={{ fontSize: "0.83rem", lineHeight: 1.8 }}>
        Limpeza profissional de estofados ao domicílio em toda a região do
        Algarve.
        <br />
        Faro · Albufeira · Lagos · Portimão · Tavira · Loulé · Olhão · Quarteira
        · Vilamoura · Silves
        <br />© 2025 CleanSofa Algarve, Lda.
        <br />
        <span
          style={{ cursor: "pointer", textDecoration: "underline" }}
          onClick={() => window.open(WHATSAPP_LINK, "_blank")}
        >
          WhatsApp
        </span>
      </div>
    </footer>
  );
}
