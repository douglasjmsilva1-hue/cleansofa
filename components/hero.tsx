"use client";

const WHATSAPP_LINK =
  "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";

const STATS = [
  { num: "800+", label: "Clientes no Algarve" },
  { num: "100%", label: "Garantia de Resultado" },
  { num: "16", label: "Concelhos Servidos" },
  { num: "4.9★", label: "Avaliação Google" },
];

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1f3d2b 0%, #2d5a3e 40%, #1a3328 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "68px",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 20% 50%, rgba(184,144,74,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "3rem 1.5rem",
          maxWidth: "800px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            background: "rgba(184,144,74,0.2)",
            border: "1px solid rgba(184,144,74,0.4)",
            color: "#e8c07a",
            padding: "6px 18px",
            borderRadius: "20px",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          Serviço Premium no Algarve
        </span>

        <h1
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2.8rem, 7vw, 5rem)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.1,
            marginBottom: "1.2rem",
            letterSpacing: "-0.02em",
          }}
        >
          O seu estofado <span style={{ color: "#e8c07a" }}>impecável</span>
          <br />
          em todo o Algarve
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
            maxWidth: "560px",
            margin: "0 auto 2.5rem",
            fontWeight: 300,
          }}
        >
          Limpeza profissional de sofás, colchões e automóveis em Faro,
          Albufeira, Lagos, Portimão, Tavira e toda a região do Algarve.
          Garantia total ou repetimos gratuitamente.
        </p>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => scrollTo("servicos")}
            style={{
              background: "#b8904a",
              color: "#fff",
              border: "none",
              borderRadius: "32px",
              padding: "14px 32px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-dm-sans), sans-serif",
              transition: "all 0.2s",
              letterSpacing: "0.01em",
            }}
          >
            Ver Serviços & Preços
          </button>
          <button
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            style={{
              background: "transparent",
              color: "#fff",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: "32px",
              padding: "12px 28px",
              fontSize: "1rem",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "var(--font-dm-sans), sans-serif",
              transition: "all 0.2s",
            }}
          >
            Pedir Orçamento
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "3rem",
            justifyContent: "center",
            marginTop: "4rem",
            flexWrap: "wrap",
          }}
        >
          {STATS.map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "2.2rem",
                  fontWeight: 700,
                  color: "#e8c07a",
                  display: "block",
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "rgba(255,255,255,0.6)",
                  fontWeight: 400,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
