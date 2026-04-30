"use client";

const WHATSAPP_LINK =
  "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";

const SERVICES = [
  {
    id: 1,
    icon: "🛋️",
    name: "Sofá (2 lugares)",
    desc: "Limpeza profunda com extração de sujidade e bacterias",
    price: "49€",
    time: "1–2h",
    popular: false,
  },
  {
    id: 2,
    icon: "🛋️",
    name: "Sofá (3 lugares)",
    desc: "Limpeza profunda com extração de sujidade e bacterias",
    price: "65€",
    time: "2h",
    popular: true,
  },
  {
    id: 3,
    icon: "🪑",
    name: "Cadeira/Poltrona",
    desc: "Limpeza individual de cadeiras e poltronas",
    price: "25€",
    time: "45min",
    popular: false,
  },
  {
    id: 4,
    icon: "🛏️",
    name: "Colchão Solteiro",
    desc: "Higienização e remoção de ácaros",
    price: "55€",
    time: "1–2h",
    popular: false,
  },
  {
    id: 5,
    icon: "🛏️",
    name: "Colchão Casal",
    desc: "Higienização e remoção de ácaros",
    price: "75€",
    time: "2h",
    popular: false,
  },
  {
    id: 6,
    icon: "🚗",
    name: "Interior Automóvel",
    desc: "Limpeza de bancos, tapetes e tecto interior",
    price: "89€",
    time: "2–3h",
    popular: false,
  },
  {
    id: 7,
    icon: "🪑",
    name: "Cadeiras de Escritório",
    desc: "Pack de 4 cadeiras de escritório (preço unitário €18)",
    price: "60€",
    time: "2h",
    popular: false,
  },
  {
    id: 8,
    icon: "🏠",
    name: "Pack Habitação",
    desc: "Sofá 3L + Poltrona + Colchão casal — solução completa",
    price: "189€",
    time: "4–5h",
    popular: true,
  },
];

export function Services() {
  return (
    <div id="servicos" style={{ background: "#faf8f4" }}>
      <div
        style={{
          padding: "5rem 2rem",
          maxWidth: "1100px",
          margin: "0 auto",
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
          Os Nossos <span style={{ color: "#b8904a" }}>Serviços</span>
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
          Preços transparentes, sem surpresas. Deslocação gratuita em todo o
          Algarve.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {SERVICES.map((s) => (
            <div
              key={s.id}
              style={{
                background: "#fff",
                border: s.popular
                  ? "2px solid #b8904a"
                  : "1px solid #e8e2d6",
                borderRadius: "16px",
                padding: "1.5rem",
                position: "relative",
                transition: "all 0.25s",
                boxShadow: s.popular
                  ? "0 4px 24px rgba(184,144,74,0.12)"
                  : "none",
              }}
            >
              {s.popular && (
                <span
                  style={{
                    position: "absolute",
                    top: "-10px",
                    right: "16px",
                    background: "#b8904a",
                    color: "#fff",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Mais Popular
                </span>
              )}
              <span
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "0.75rem",
                  display: "block",
                }}
              >
                {s.icon}
              </span>
              <div
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#1f3d2b",
                  marginBottom: "0.3rem",
                }}
              >
                {s.name}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#777",
                  lineHeight: 1.5,
                  marginBottom: "1rem",
                }}
              >
                {s.desc}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid #f0ece4",
                  paddingTop: "0.75rem",
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "#b8904a",
                    }}
                  >
                    {s.price}
                  </span>
                  <br />
                  <span style={{ fontSize: "0.78rem", color: "#999" }}>
                    ⏱ {s.time}
                  </span>
                </div>
                <button
                  onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                  style={{
                    background: "#1f3d2b",
                    color: "#fff",
                    border: "none",
                    borderRadius: "20px",
                    padding: "7px 16px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Hotel Banner */}
        <div
          style={{
            marginTop: "2rem",
            background: "linear-gradient(135deg, #1f3d2b, #2d5a3e)",
            borderRadius: "16px",
            padding: "1.5rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <div
              style={{
                color: "#e8c07a",
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
            >
              🏨 Também servimos hotéis e alojamentos locais!
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "0.875rem",
                marginTop: "3px",
              }}
            >
              Soluções para unidades turísticas em todo o Algarve. Peça
              orçamento especial.
            </div>
          </div>
          <button
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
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
            }}
          >
            Saber Mais
          </button>
        </div>
      </div>
    </div>
  );
}
