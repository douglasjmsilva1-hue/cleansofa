"use client";

import { useState } from "react";

const WHATSAPP_LINK =
  "https://wa.me/351930496238?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20serviços%20de%20limpeza.";

const NAV_ITEMS = [
  { label: "Serviços", id: "servicos" },
  { label: "Como Funciona", id: "como-funciona" },
  { label: "Avaliações", id: "avaliacoes" },
  { label: "Contacto", id: "contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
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
      }}
    >
      <div
        onClick={() => scrollTo("inicio")}
        style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "1.6rem",
          fontWeight: 700,
          color: "#1f3d2b",
          letterSpacing: "-0.01em",
          cursor: "pointer",
        }}
      >
        Clean<span style={{ color: "#b8904a" }}>Sofa</span>
        <span
          style={{
            fontSize: "0.8rem",
            fontWeight: 400,
            color: "#888",
            marginLeft: "6px",
          }}
        >
          Algarve
        </span>
      </div>

      {/* Desktop Nav */}
      <ul
        style={{
          display: menuOpen ? "none" : "flex",
          gap: "2rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
        className="hidden md:flex"
      >
        {NAV_ITEMS.map(({ label, id }) => (
          <li key={id}>
            <span
              onClick={() => scrollTo(id)}
              style={{
                fontSize: "0.9rem",
                fontWeight: 500,
                color: "#444",
                cursor: "pointer",
                transition: "color 0.2s",
                letterSpacing: "0.01em",
              }}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden"
        style={{
          background: "none",
          border: "none",
          fontSize: "1.5rem",
          cursor: "pointer",
          padding: "8px",
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* WhatsApp Button */}
      <button
        onClick={() => window.open(WHATSAPP_LINK, "_blank")}
        style={{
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
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
        className="hidden md:flex"
      >
        <span>📱</span> WhatsApp
      </button>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "68px",
            left: 0,
            right: 0,
            background: "rgba(250,248,244,0.98)",
            padding: "1rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            borderBottom: "1px solid #e8e2d6",
          }}
          className="md:hidden"
        >
          {NAV_ITEMS.map(({ label, id }) => (
            <span
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                fontSize: "1rem",
                fontWeight: 500,
                color: "#444",
                cursor: "pointer",
                padding: "0.5rem 0",
              }}
            >
              {label}
            </span>
          ))}
          <button
            onClick={() => window.open(WHATSAPP_LINK, "_blank")}
            style={{
              background: "#25d366",
              color: "#fff",
              border: "none",
              borderRadius: "24px",
              padding: "12px 20px",
              fontSize: "0.875rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
            }}
          >
            <span>📱</span> WhatsApp
          </button>
        </div>
      )}
    </nav>
  );
}
