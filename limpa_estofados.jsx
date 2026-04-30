import { useState, useEffect, useRef } from "react";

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

const SYSTEM_PROMPT = `Você é o assistente virtual da CleanSofa Algarve, especialista em limpeza profissional de estofados. O seu nome é Sofia.

EMPRESA: CleanSofa Algarve
ÁREA DE SERVIÇO: Exclusivamente o Algarve — Faro, Albufeira, Lagos, Portimão, Tavira, Loulé, Olhão, Quarteira, Vilamoura, Silves, Lagoa, Armação de Pêra, Sagres, Vila Real de Santo António e toda a região do Algarve.
IMPORTANTE: NÃO servimos fora do Algarve. Se o cliente for de outra região, informe educadamente que apenas operamos no Algarve.
CONTATO WHATSAPP: +351 930 496 238
INSTAGRAM: @cleansofa.algarve

SERVIÇOS E PREÇOS:
- Sofá 2 lugares: 49€ (1–2h)
- Sofá 3 lugares: 65€ (2h) ⭐ MAIS POPULAR
- Cadeira/Poltrona: 25€ (45min)
- Colchão Solteiro: 55€ (1–2h)
- Colchão Casal: 75€ (2h)
- Interior Automóvel: 89€ (2–3h)
- Pack 4 Cadeiras Escritório: 60€ (2h)
- Pack Habitação Completo (Sofá 3L + Poltrona + Colchão casal): 189€ (4–5h)

INFORMAÇÕES IMPORTANTES:
- Deslocação gratuita em toda a região do Algarve.
- Servimos hotéis, apartamentos turísticos, alojamentos locais (AL) e habitações particulares.
- Usamos apenas produtos ecológicos e certificados, seguros para crianças e animais.
- Garantia de satisfação 100% ou repetimos o serviço gratuitamente.
- Pagamentos aceites: MB Way, Transferência, Dinheiro
- Tempo de resposta: imediato via WhatsApp
- Disponibilidade: Segunda a Sábado, 8h–20h (época alta: também Domingo)

COMO FUNCIONA:
1. Cliente escolhe o serviço e data desejada
2. Enviamos orçamento via WhatsApp
3. Cliente confirma e agendamos
4. Técnico vai ao local no Algarve
5. Serviço realizado com garantia

INSTRUÇÕES:
- Comunique SEMPRE em português europeu
- Seja simpática, profissional e prestável
- Pergunte sempre em que cidade/zona do Algarve o cliente se encontra
- Ajude o cliente a escolher o serviço certo para as suas necessidades
- Incentive a finalizar a reserva via WhatsApp
- Se o cliente pedir orçamento, calcule o total com base nos preços acima
- Mencione que servimos hotéis e alojamentos locais quando relevante
- Para agendamento, peça: nome, morada (cidade no Algarve), data preferida, serviço desejado
- Após recolher informações, sempre direcione para WhatsApp para confirmar
- Se alguém perguntar de fora do Algarve, informe educadamente que só operamos no Algarve

Seja concisa e amigável. Máximo 3 parágrafos por resposta.`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Olá! 👋 Sou a **Sofia**, a assistente virtual da CleanSofa Algarve. Como posso ajudá-lo(a) hoje?\n\nServimos toda a região do Algarve:\nFaro · Albufeira · Lagos · Portimão · Tavira · Loulé · Olhão · e mais!\n\n• Orçamentos personalizados\n• Agendamento ao domicílio\n• Serviços para hotéis e AL\n\nEm que cidade do Algarve se encontra? 📍",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const chatEndRef = useRef(null);
  const chatHistoryRef = useRef([]);

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newHistory = [...chatHistoryRef.current, userMsg];
    chatHistoryRef.current = newHistory;
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.REACT_APP_ANTHROPIC_KEY || "",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newHistory,
        }),
      });
      const data = await res.json();
      const reply =
        data.content?.[0]?.text || "Desculpe, ocorreu um erro. Tente novamente.";
      const assistantMsg = { role: "assistant", content: reply };
      chatHistoryRef.current = [...newHistory, assistantMsg];
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Desculpe, ocorreu um erro de ligação. Por favor contacte-nos diretamente via WhatsApp.",
        },
      ]);
    }
    setLoading(false);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setActiveSection(id);
  };

  const whatsappLink =
    "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";


  const renderMessage = (text) => {
    return text.split("\n").map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: bold }} />
          {i < text.split("\n").length - 1 && <br />}
        </span>
      );
    });
  };

  const S = {
    root: {
      fontFamily: "'DM Sans', sans-serif",
      background: "#faf8f4",
      color: "#1a1a18",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: "rgba(250,248,244,0.96)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid #e8e2d6",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "68px",
    },
    logo: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.6rem",
      fontWeight: 700,
      color: "#1f3d2b",
      letterSpacing: "-0.01em",
      cursor: "pointer",
    },
    logoSpan: { color: "#b8904a" },
    navLinks: {
      display: "flex",
      gap: "2rem",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: {
      fontSize: "0.9rem",
      fontWeight: 500,
      color: "#444",
      cursor: "pointer",
      transition: "color 0.2s",
      letterSpacing: "0.01em",
    },
    navWa: {
      background: "#25d366",
      color: "#fff",
      border: "none",
      borderRadius: "24px",
      padding: "9px 20px",
      fontSize: "0.875rem",
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "'DM Sans', sans-serif",
    },
    hero: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1f3d2b 0%, #2d5a3e 40%, #1a3328 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      paddingTop: "68px",
    },
    heroOverlay: {
      position: "absolute",
      inset: 0,
      backgroundImage:
        "radial-gradient(ellipse at 20% 50%, rgba(184,144,74,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
    },
    heroContent: {
      position: "relative",
      zIndex: 2,
      textAlign: "center",
      padding: "3rem 1.5rem",
      maxWidth: "800px",
    },
    heroBadge: {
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
    },
    heroTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(2.8rem, 7vw, 5rem)",
      fontWeight: 700,
      color: "#fff",
      lineHeight: 1.1,
      marginBottom: "1.2rem",
      letterSpacing: "-0.02em",
    },
    heroGold: { color: "#e8c07a" },
    heroSub: {
      fontSize: "1.1rem",
      color: "rgba(255,255,255,0.75)",
      lineHeight: 1.7,
      marginBottom: "2.5rem",
      maxWidth: "560px",
      margin: "0 auto 2.5rem",
      fontWeight: 300,
    },
    heroBtns: {
      display: "flex",
      gap: "1rem",
      justifyContent: "center",
      flexWrap: "wrap",
    },
    btnPrimary: {
      background: "#b8904a",
      color: "#fff",
      border: "none",
      borderRadius: "32px",
      padding: "14px 32px",
      fontSize: "1rem",
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif",
      transition: "all 0.2s",
      letterSpacing: "0.01em",
    },
    btnOutline: {
      background: "transparent",
      color: "#fff",
      border: "2px solid rgba(255,255,255,0.4)",
      borderRadius: "32px",
      padding: "12px 28px",
      fontSize: "1rem",
      fontWeight: 500,
      cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif",
      transition: "all 0.2s",
    },
    heroStats: {
      display: "flex",
      gap: "3rem",
      justifyContent: "center",
      marginTop: "4rem",
      flexWrap: "wrap",
    },
    stat: { textAlign: "center" },
    statNum: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "2.2rem",
      fontWeight: 700,
      color: "#e8c07a",
      display: "block",
    },
    statLabel: {
      fontSize: "0.8rem",
      color: "rgba(255,255,255,0.6)",
      fontWeight: 400,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    section: {
      padding: "5rem 2rem",
      maxWidth: "1100px",
      margin: "0 auto",
    },
    sectionTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 700,
      color: "#1f3d2b",
      textAlign: "center",
      marginBottom: "0.5rem",
      letterSpacing: "-0.01em",
    },
    sectionSub: {
      textAlign: "center",
      color: "#666",
      fontSize: "1rem",
      marginBottom: "3rem",
      fontWeight: 300,
    },
    accent: { color: "#b8904a" },
    servicesGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: "1.25rem",
    },
    serviceCard: {
      background: "#fff",
      border: "1px solid #e8e2d6",
      borderRadius: "16px",
      padding: "1.5rem",
      position: "relative",
      transition: "all 0.25s",
      cursor: "default",
    },
    serviceCardPopular: {
      border: "2px solid #b8904a",
      boxShadow: "0 4px 24px rgba(184,144,74,0.12)",
    },
    popularBadge: {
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
    },
    serviceIcon: { fontSize: "1.8rem", marginBottom: "0.75rem", display: "block" },
    serviceName: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.2rem",
      fontWeight: 700,
      color: "#1f3d2b",
      marginBottom: "0.3rem",
    },
    serviceDesc: { fontSize: "0.85rem", color: "#777", lineHeight: 1.5, marginBottom: "1rem" },
    serviceFooter: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderTop: "1px solid #f0ece4",
      paddingTop: "0.75rem",
    },
    servicePrice: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#b8904a",
    },
    serviceTime: { fontSize: "0.78rem", color: "#999" },
    bookBtn: {
      background: "#1f3d2b",
      color: "#fff",
      border: "none",
      borderRadius: "20px",
      padding: "7px 16px",
      fontSize: "0.8rem",
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "'DM Sans', sans-serif",
    },
    howSection: {
      background: "#1f3d2b",
      padding: "5rem 2rem",
    },
    howInner: {
      maxWidth: "1100px",
      margin: "0 auto",
    },
    howTitleW: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 700,
      color: "#fff",
      textAlign: "center",
      marginBottom: "0.5rem",
    },
    howSubW: { textAlign: "center", color: "rgba(255,255,255,0.6)", marginBottom: "3rem" },
    stepsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "1.5rem",
    },
    step: {
      textAlign: "center",
      padding: "1.5rem 1rem",
    },
    stepNum: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "3rem",
      fontWeight: 700,
      color: "#e8c07a",
      display: "block",
      lineHeight: 1,
      marginBottom: "0.75rem",
    },
    stepTitle: {
      fontWeight: 600,
      color: "#fff",
      marginBottom: "0.4rem",
      fontSize: "0.95rem",
    },
    stepDesc: { fontSize: "0.83rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 },
    reviewsSection: {
      background: "#f5f0e8",
      padding: "5rem 2rem",
    },
    reviewsInner: { maxWidth: "1100px", margin: "0 auto" },
    reviewsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "1.25rem",
    },
    reviewCard: {
      background: "#fff",
      border: "1px solid #e8e2d6",
      borderRadius: "16px",
      padding: "1.5rem",
    },
    stars: { color: "#b8904a", fontSize: "1rem", marginBottom: "0.75rem" },
    reviewText: {
      color: "#444",
      fontSize: "0.9rem",
      lineHeight: 1.7,
      fontStyle: "italic",
      marginBottom: "1rem",
    },
    reviewer: { fontSize: "0.83rem", fontWeight: 600, color: "#1f3d2b" },
    reviewLoc: { fontSize: "0.78rem", color: "#999" },
    contactSection: {
      background: "#fff",
      padding: "5rem 2rem",
    },
    contactInner: {
      maxWidth: "900px",
      margin: "0 auto",
      textAlign: "center",
    },
    contactCards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "1.25rem",
      marginTop: "2.5rem",
    },
    contactCard: {
      background: "#faf8f4",
      border: "1px solid #e8e2d6",
      borderRadius: "16px",
      padding: "2rem 1.5rem",
      cursor: "pointer",
      transition: "all 0.2s",
      textDecoration: "none",
      display: "block",
    },
    contactCardIcon: { fontSize: "2rem", marginBottom: "0.75rem", display: "block" },
    contactCardTitle: {
      fontWeight: 700,
      fontSize: "1rem",
      color: "#1f3d2b",
      marginBottom: "0.3rem",
    },
    contactCardSub: { fontSize: "0.83rem", color: "#888" },
    footer: {
      background: "#111a14",
      color: "rgba(255,255,255,0.6)",
      padding: "2rem",
      textAlign: "center",
    },
    footerLogo: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "1.4rem",
      fontWeight: 700,
      color: "#fff",
      marginBottom: "0.5rem",
    },
    footerText: { fontSize: "0.83rem", lineHeight: 1.8 },
    chatBtn: {
      position: "fixed",
      bottom: "24px",
      right: "24px",
      zIndex: 200,
      background: "linear-gradient(135deg, #1f3d2b, #2d5a3e)",
      color: "#fff",
      border: "none",
      borderRadius: "50px",
      padding: "14px 22px",
      fontSize: "0.9rem",
      fontWeight: 700,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontFamily: "'DM Sans', sans-serif",
      boxShadow: "0 4px 20px rgba(31,61,43,0.4)",
    },
    chatBadge: {
      background: "#e8c07a",
      color: "#1f3d2b",
      borderRadius: "50%",
      width: "20px",
      height: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "0.75rem",
      fontWeight: 800,
    },
    chatWindow: {
      position: "fixed",
      bottom: "90px",
      right: "24px",
      zIndex: 199,
      width: "min(380px, calc(100vw - 48px))",
      background: "#fff",
      borderRadius: "20px",
      boxShadow: "0 12px 48px rgba(0,0,0,0.2)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      height: "520px",
    },
    chatHeader: {
      background: "linear-gradient(135deg, #1f3d2b, #2d5a3e)",
      padding: "1rem 1.25rem",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    chatAvatar: {
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      background: "rgba(232,192,122,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
      border: "2px solid rgba(232,192,122,0.5)",
    },
    chatHeaderInfo: { flex: 1 },
    chatAgentName: {
      fontWeight: 700,
      color: "#fff",
      fontSize: "0.95rem",
      display: "block",
    },
    chatStatus: {
      fontSize: "0.75rem",
      color: "rgba(255,255,255,0.65)",
      display: "flex",
      alignItems: "center",
      gap: "5px",
    },
    chatDot: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "#4ade80",
      display: "inline-block",
    },
    chatClose: {
      background: "none",
      border: "none",
      color: "rgba(255,255,255,0.7)",
      fontSize: "1.3rem",
      cursor: "pointer",
      padding: "4px",
    },
    chatMessages: {
      flex: 1,
      overflowY: "auto",
      padding: "1rem",
      display: "flex",
      flexDirection: "column",
      gap: "0.75rem",
      background: "#faf8f4",
    },
    msgAssistant: {
      alignSelf: "flex-start",
      background: "#fff",
      border: "1px solid #e8e2d6",
      borderRadius: "16px 16px 16px 4px",
      padding: "10px 14px",
      maxWidth: "80%",
      fontSize: "0.875rem",
      color: "#333",
      lineHeight: 1.6,
    },
    msgUser: {
      alignSelf: "flex-end",
      background: "#1f3d2b",
      borderRadius: "16px 16px 4px 16px",
      padding: "10px 14px",
      maxWidth: "80%",
      fontSize: "0.875rem",
      color: "#fff",
      lineHeight: 1.6,
    },
    chatInputRow: {
      display: "flex",
      gap: "8px",
      padding: "0.75rem",
      borderTop: "1px solid #e8e2d6",
      background: "#fff",
    },
    chatInput: {
      flex: 1,
      border: "1px solid #ddd",
      borderRadius: "20px",
      padding: "9px 16px",
      fontSize: "0.875rem",
      outline: "none",
      fontFamily: "'DM Sans', sans-serif",
      color: "#333",
    },
    chatSend: {
      background: "#b8904a",
      border: "none",
      borderRadius: "50%",
      width: "38px",
      height: "38px",
      cursor: "pointer",
      color: "#fff",
      fontSize: "1rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    typing: {
      alignSelf: "flex-start",
      background: "#fff",
      border: "1px solid #e8e2d6",
      borderRadius: "16px",
      padding: "10px 16px",
      fontSize: "0.8rem",
      color: "#999",
    },
    waFloat: {
      position: "fixed",
      bottom: "90px",
      left: "24px",
      zIndex: 200,
      background: "#25d366",
      color: "#fff",
      border: "none",
      borderRadius: "50%",
      width: "52px",
      height: "52px",
      fontSize: "1.4rem",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 4px 16px rgba(37,211,102,0.4)",
    },
  };

  return (
    <div style={S.root}>
      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo} onClick={() => scrollTo("inicio")}>
          Clean<span style={S.logoSpan}>Sofa</span>
          <span style={{ fontSize: "0.8rem", fontWeight: 400, color: "#888", marginLeft: "6px" }}>
            Algarve
          </span>
        </div>
        <ul style={{ ...S.navLinks, display: menuOpen ? "none" : "flex" }}>
          {[
            ["Serviços", "servicos"],
            ["Como Funciona", "como-funciona"],
            ["Avaliações", "avaliacoes"],
            ["Contacto", "contacto"],
          ].map(([label, id]) => (
            <li key={id}>
              <span style={S.navLink} onClick={() => scrollTo(id)}>
                {label}
              </span>
            </li>
          ))}
        </ul>
        <button style={S.navWa} onClick={() => window.open(whatsappLink, "_blank")}>
          <span>📱</span> WhatsApp
        </button>
      </nav>

      {/* HERO */}
      <section id="inicio" style={S.hero}>
        <div style={S.heroOverlay} />
        <div style={S.heroContent}>
          <span style={S.heroBadge}>☀️ Serviço Premium no Algarve</span>
          <h1 style={S.heroTitle}>
            O seu estofado{" "}
            <span style={S.heroGold}>impecável</span>
            <br />
            em todo o Algarve
          </h1>
          <p style={S.heroSub}>
            Limpeza profissional de sofás, colchões e automóveis em Faro, Albufeira, Lagos, Portimão, Tavira e toda a região do Algarve. Garantia total ou repetimos gratuitamente.
          </p>
          <div style={S.heroBtns}>
            <button style={S.btnPrimary} onClick={() => scrollTo("servicos")}>
              Ver Serviços & Preços
            </button>
            <button style={S.btnOutline} onClick={() => window.open(whatsappLink, "_blank")}>
              Pedir Orçamento
            </button>
          </div>
          <div style={S.heroStats}>
            {[
              ["800+", "Clientes no Algarve"],
              ["100%", "Garantia de Resultado"],
              ["16", "Concelhos Servidos"],
              ["4.9★", "Avaliação Google"],
            ].map(([num, label]) => (
              <div key={label} style={S.stat}>
                <span style={S.statNum}>{num}</span>
                <span style={S.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <div id="servicos" style={{ background: "#faf8f4" }}>
        <div style={S.section}>
          <h2 style={S.sectionTitle}>
            Os Nossos <span style={S.accent}>Serviços</span>
          </h2>
          <p style={S.sectionSub}>
            Preços transparentes, sem surpresas. Deslocação gratuita em todo o Algarve.
          </p>
          <div style={S.servicesGrid}>
            {SERVICES.map((s) => (
              <div
                key={s.id}
                style={{
                  ...S.serviceCard,
                  ...(s.popular ? S.serviceCardPopular : {}),
                }}
              >
                {s.popular && <span style={S.popularBadge}>⭐ Mais Popular</span>}
                <span style={S.serviceIcon}>{s.icon}</span>
                <div style={S.serviceName}>{s.name}</div>
                <div style={S.serviceDesc}>{s.desc}</div>
                <div style={S.serviceFooter}>
                  <div>
                    <span style={S.servicePrice}>{s.price}</span>
                    <br />
                    <span style={S.serviceTime}>⏱ {s.time}</span>
                  </div>
                  <button
                    style={S.bookBtn}
                    onClick={() => window.open(whatsappLink, "_blank")}
                  >
                    Reservar
                  </button>
                </div>
              </div>
            ))}
          </div>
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
              <div style={{ color: "#e8c07a", fontWeight: 700, fontSize: "1.05rem" }}>
                🏨 Também servimos hotéis e alojamentos locais!
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.875rem", marginTop: "3px" }}>
                Soluções para unidades turísticas em todo o Algarve. Peça orçamento especial.
              </div>
            </div>
            <button style={S.btnPrimary} onClick={() => window.open(whatsappLink, "_blank")}>
              Saber Mais
            </button>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div id="como-funciona" style={S.howSection}>
        <div style={S.howInner}>
          <h2 style={S.howTitleW}>
            Como <span style={{ color: "#e8c07a" }}>Funciona</span>
          </h2>
          <p style={S.howSubW}>Processo simples, resultado extraordinário</p>
          <div style={S.stepsGrid}>
            {[
              ["1", "Contacte-nos", "Via WhatsApp, Instagram ou pelo assistente virtual — respondemos de imediato"],
              ["2", "Orçamento", "Recebe orçamento personalizado em menos de 10 minutos"],
              ["3", "Agendamento", "Escolhe o dia e hora que mais lhe convém no Algarve"],
              ["4", "Limpeza", "O nosso técnico vai ao seu domicílio em qualquer ponto do Algarve"],
              ["5", "Resultado", "Estofados limpos, higienizados e com fragrância fresca"],
            ].map(([n, t, d]) => (
              <div key={n} style={S.step}>
                <span style={S.stepNum}>{n}</span>
                <div style={S.stepTitle}>{t}</div>
                <div style={S.stepDesc}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEWS */}
      <div id="avaliacoes" style={S.reviewsSection}>
        <div style={S.reviewsInner}>
          <h2 style={S.sectionTitle}>
            O Que Dizem os <span style={S.accent}>Nossos Clientes</span>
          </h2>
          <p style={S.sectionSub}>Mais de 800 famílias e unidades turísticas do Algarve já confiam em nós</p>
          <div style={S.reviewsGrid}>
            {[
              ["★★★★★", "Ficámos impressionados com o resultado! O sofá parece novo. Técnico muito profissional e pontual. Recomendo a toda a gente!", "Ana Ferreira", "Albufeira"],
              ["★★★★★", "Serviço excelente! O meu cão costumava deitar-se no sofá e o cheiro era horrível. Após a limpeza, ficou impecável. Obrigado!", "João Santos", "Portimão"],
              ["★★★★★", "Fiz o colchão e o sofá ao mesmo tempo. Ótima relação qualidade-preço. Já recomendei a vários amigos e família.", "Carla Mendes", "Lagos"],
              ["★★★★★", "Contactei pelo WhatsApp e em menos de 10 minutos já tinha orçamento. Muito simples e prático. O trabalho foi perfeito!", "Rui Costa", "Tavira"],
              ["★★★★★", "Uso o serviço para o meu alojamento local em Vilamoura. Resultado impecável, hóspedes adoram! Parceria excelente.", "Marta Oliveira", "Vilamoura"],
              ["★★★★★", "Limparam os estofados do meu hotel em tempo recorde. Preço justo e resultado fantástico. Voltarei com certeza!", "Pedro Alves", "Faro"],
            ].map(([stars, text, name, loc]) => (
              <div key={name} style={S.reviewCard}>
                <div style={S.stars}>{stars}</div>
                <p style={S.reviewText}>"{text}"</p>
                <div style={S.reviewer}>{name}</div>
                <div style={S.reviewLoc}>{loc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div id="contacto" style={S.contactSection}>
        <div style={S.contactInner}>
          <h2 style={S.sectionTitle}>
            Fale <span style={S.accent}>Connosco</span>
          </h2>
          <p style={S.sectionSub}>
            Disponíveis segunda a sábado, 8h–20h (época alta também ao domingo). Cobrimos todo o Algarve!
          </p>
          <div style={S.contactCards}>
            <a href={whatsappLink} target="_blank" rel="noopener" style={S.contactCard}>
              <span style={S.contactCardIcon}>💬</span>
              <div style={S.contactCardTitle}>WhatsApp</div>
              <div style={S.contactCardSub}>+351 930 496 238</div>
              <div style={{ ...S.contactCardSub, marginTop: "6px", color: "#25d366", fontWeight: 600 }}>
                Resposta imediata →
              </div>
            </a>

            <div
              style={{ ...S.contactCard, cursor: "pointer" }}
              onClick={() => setChatOpen(true)}
            >
              <span style={S.contactCardIcon}>🤖</span>
              <div style={S.contactCardTitle}>Assistente IA</div>
              <div style={S.contactCardSub}>Sofia — sempre disponível</div>
              <div style={{ ...S.contactCardSub, marginTop: "6px", color: "#b8904a", fontWeight: 600 }}>
                Conversar agora →
              </div>
            </div>
            <a href="mailto:silva@cleansofa.site" style={S.contactCard}>
              <span style={S.contactCardIcon}>✉️</span>
              <div style={S.contactCardTitle}>Email</div>
              <div style={S.contactCardSub}>silva@cleansofa.site</div>
              <div style={{ ...S.contactCardSub, marginTop: "6px", color: "#666", fontWeight: 600 }}>
                Enviar mensagem →
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={S.footer}>
        <div style={S.footerLogo}>
          Clean<span style={{ color: "#b8904a" }}>Sofa</span> Algarve
        </div>
        <div style={S.footerText}>
          Limpeza profissional de estofados ao domicílio em toda a região do Algarve.
          <br />
          Faro · Albufeira · Lagos · Portimão · Tavira · Loulé · Olhão · Quarteira · Vilamoura · Silves
          <br />
          © 2025 CleanSofa Algarve, Lda.
          <br />
          <span
            style={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => window.open(whatsappLink, "_blank")}
          >
            WhatsApp
          </span>
        </div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <button style={S.waFloat} onClick={() => window.open(whatsappLink, "_blank")} title="WhatsApp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </button>

      {/* AI CHAT BUTTON */}
      <button style={S.chatBtn} onClick={() => setChatOpen((v) => !v)}>
        <span>🤖</span>
        <span>Sofia IA</span>
        {!chatOpen && <span style={S.chatBadge}>1</span>}
      </button>

      {/* CHAT WINDOW */}
      {chatOpen && (
        <div style={S.chatWindow}>
          <div style={S.chatHeader}>
            <div style={S.chatAvatar}>🤖</div>
            <div style={S.chatHeaderInfo}>
              <span style={S.chatAgentName}>Sofia — Assistente CleanSofa Algarve</span>
              <span style={S.chatStatus}>
                <span style={S.chatDot} /> Online agora
              </span>
            </div>
            <button style={S.chatClose} onClick={() => setChatOpen(false)}>
              ✕
            </button>
          </div>

          <div style={S.chatMessages}>
            {messages.map((m, i) => (
              <div key={i} style={m.role === "assistant" ? S.msgAssistant : S.msgUser}>
                {renderMessage(m.content)}
              </div>
            ))}
            {loading && (
              <div style={S.typing}>
                <span>Sofia está a escrever</span>{" "}
                <span style={{ letterSpacing: "2px" }}>•••</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div style={S.chatInputRow}>
            <input
              style={S.chatInput}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Escreva a sua mensagem..."
            />
            <button style={S.chatSend} onClick={sendMessage} disabled={loading}>
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
