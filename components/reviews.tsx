const REVIEWS = [
  {
    stars: "★★★★★",
    text: "Ficámos impressionados com o resultado! O sofá parece novo. Técnico muito profissional e pontual. Recomendo a toda a gente!",
    name: "Ana Ferreira",
    location: "Albufeira",
  },
  {
    stars: "★★★★★",
    text: "Serviço excelente! O meu cão costumava deitar-se no sofá e o cheiro era horrível. Após a limpeza, ficou impecável. Obrigado!",
    name: "João Santos",
    location: "Portimão",
  },
  {
    stars: "★★★★★",
    text: "Fiz o colchão e o sofá ao mesmo tempo. Ótima relação qualidade-preço. Já recomendei a vários amigos e família.",
    name: "Carla Mendes",
    location: "Lagos",
  },
  {
    stars: "★★★★★",
    text: "Contactei pelo WhatsApp e em menos de 10 minutos já tinha orçamento. Muito simples e prático. O trabalho foi perfeito!",
    name: "Rui Costa",
    location: "Tavira",
  },
  {
    stars: "★★★★★",
    text: "Uso o serviço para o meu alojamento local em Vilamoura. Resultado impecável, hóspedes adoram! Parceria excelente.",
    name: "Marta Oliveira",
    location: "Vilamoura",
  },
  {
    stars: "★★★★★",
    text: "Limparam os estofados do meu hotel em tempo recorde. Preço justo e resultado fantástico. Voltarei com certeza!",
    name: "Pedro Alves",
    location: "Faro",
  },
];

export function Reviews() {
  return (
    <div
      id="avaliacoes"
      style={{
        background: "#f5f0e8",
        padding: "5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
          O Que Dizem os{" "}
          <span style={{ color: "#b8904a" }}>Nossos Clientes</span>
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
          Mais de 800 famílias e unidades turísticas do Algarve já confiam em
          nós
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {REVIEWS.map(({ stars, text, name, location }) => (
            <div
              key={name}
              style={{
                background: "#fff",
                border: "1px solid #e8e2d6",
                borderRadius: "16px",
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  color: "#b8904a",
                  fontSize: "1rem",
                  marginBottom: "0.75rem",
                }}
              >
                {stars}
              </div>
              <p
                style={{
                  color: "#444",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  marginBottom: "1rem",
                }}
              >
                &quot;{text}&quot;
              </p>
              <div
                style={{
                  fontSize: "0.83rem",
                  fontWeight: 600,
                  color: "#1f3d2b",
                }}
              >
                {name}
              </div>
              <div style={{ fontSize: "0.78rem", color: "#999" }}>
                {location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
