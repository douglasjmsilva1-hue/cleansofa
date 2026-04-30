const STEPS = [
  {
    num: "1",
    title: "Contacte-nos",
    desc: "Via WhatsApp, Instagram ou pelo assistente virtual — respondemos de imediato",
  },
  {
    num: "2",
    title: "Orçamento",
    desc: "Recebe orçamento personalizado em menos de 10 minutos",
  },
  {
    num: "3",
    title: "Agendamento",
    desc: "Escolhe o dia e hora que mais lhe convém no Algarve",
  },
  {
    num: "4",
    title: "Limpeza",
    desc: "O nosso técnico vai ao seu domicílio em qualquer ponto do Algarve",
  },
  {
    num: "5",
    title: "Resultado",
    desc: "Estofados limpos, higienizados e com fragrância fresca",
  },
];

export function HowItWorks() {
  return (
    <div
      id="como-funciona"
      style={{
        background: "#1f3d2b",
        padding: "5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "#fff",
            textAlign: "center",
            marginBottom: "0.5rem",
          }}
        >
          Como <span style={{ color: "#e8c07a" }}>Funciona</span>
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.6)",
            marginBottom: "3rem",
          }}
        >
          Processo simples, resultado extraordinário
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {STEPS.map(({ num, title, desc }) => (
            <div
              key={num}
              style={{
                textAlign: "center",
                padding: "1.5rem 1rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "3rem",
                  fontWeight: 700,
                  color: "#e8c07a",
                  display: "block",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                }}
              >
                {num}
              </span>
              <div
                style={{
                  fontWeight: 600,
                  color: "#fff",
                  marginBottom: "0.4rem",
                  fontSize: "0.95rem",
                }}
              >
                {title}
              </div>
              <div
                style={{
                  fontSize: "0.83rem",
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.6,
                }}
              >
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
