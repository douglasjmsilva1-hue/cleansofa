"use client";

const WHATSAPP_LINK =
  "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";

export function Contact() {
  return (
    <div
      id="contacto"
      style={{
        background: "#fff",
        padding: "5rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "#1f3d2b",
            textAlign: "center",
            marginBottom: "0.5rem",
            letterSpacing: "-0.01em",
          }}
        >
          Fale <span style={{ color: "#b8904a" }}>Connosco</span>
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "#666",
            fontSize: "1rem",
            marginBottom: "3rem",
            fontWeight: 300,
          }}
        >
          Disponíveis segunda a sábado, 8h–20h (época alta também ao domingo).
          Cobrimos todo o Algarve!
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.25rem",
            marginTop: "2.5rem",
          }}
        >
          {/* WhatsApp Card */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#faf8f4",
              border: "1px solid #e8e2d6",
              borderRadius: "16px",
              padding: "2rem 1.5rem",
              cursor: "pointer",
              transition: "all 0.2s",
              textDecoration: "none",
              display: "block",
            }}
          >
            <span
              style={{
                fontSize: "2rem",
                marginBottom: "0.75rem",
                display: "block",
              }}
            >
              💬
            </span>
            <div
              style={{
                fontWeight: 700,
                fontSize: "1rem",
                color: "#1f3d2b",
                marginBottom: "0.3rem",
              }}
            >
              WhatsApp
            </div>
            <div style={{ fontSize: "0.83rem", color: "#888" }}>
              +351 930 496 238
            </div>
            <div
              style={{
                fontSize: "0.83rem",
                marginTop: "6px",
                color: "#25d366",
                fontWeight: 600,
              }}
            >
              Resposta imediata →
            </div>
          </a>

          {/* AI Assistant Card */}
          <div
            onClick={() => {
              const event = new CustomEvent("openChat");
              window.dispatchEvent(event);
            }}
            style={{
              background: "#faf8f4",
              border: "1px solid #e8e2d6",
              borderRadius: "16px",
              padding: "2rem 1.5rem",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <span
              style={{
                fontSize: "2rem",
                marginBottom: "0.75rem",
                display: "block",
              }}
            >
              🤖
            </span>
            <div
              style={{
                fontWeight: 700,
                fontSize: "1rem",
                color: "#1f3d2b",
                marginBottom: "0.3rem",
              }}
            >
              Assistente IA
            </div>
            <div style={{ fontSize: "0.83rem", color: "#888" }}>
              Sofia — sempre disponível
            </div>
            <div
              style={{
                fontSize: "0.83rem",
                marginTop: "6px",
                color: "#b8904a",
                fontWeight: 600,
              }}
            >
              Conversar agora →
            </div>
          </div>

          {/* Email Card */}
          <a
            href="mailto:silva@cleansofa.site"
            style={{
              background: "#faf8f4",
              border: "1px solid #e8e2d6",
              borderRadius: "16px",
              padding: "2rem 1.5rem",
              cursor: "pointer",
              transition: "all 0.2s",
              textDecoration: "none",
              display: "block",
            }}
          >
            <span
              style={{
                fontSize: "2rem",
                marginBottom: "0.75rem",
                display: "block",
              }}
            >
              ✉️
            </span>
            <div
              style={{
                fontWeight: 700,
                fontSize: "1rem",
                color: "#1f3d2b",
                marginBottom: "0.3rem",
              }}
            >
              Email
            </div>
            <div style={{ fontSize: "0.83rem", color: "#888" }}>
              silva@cleansofa.site
            </div>
            <div
              style={{
                fontSize: "0.83rem",
                marginTop: "6px",
                color: "#666",
                fontWeight: 600,
              }}
            >
              Enviar mensagem →
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
