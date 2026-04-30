"use client";

import { useState, useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

const INITIAL_MESSAGE = `Olá! Sou a **Sofia**, a assistente virtual da CleanSofa Algarve. Como posso ajudá-lo(a) hoje?

Servimos toda a região do Algarve:
Faro · Albufeira · Lagos · Portimão · Tavira · Loulé · Olhão · e mais!

• Orçamentos personalizados
• Agendamento ao domicílio
• Serviços para hotéis e AL

Em que cidade do Algarve se encontra?`;

interface LocalMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export function ChatWidget() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Store messages locally to include initial greeting
  const [localMessages, setLocalMessages] = useState<LocalMessage[]>([
    { id: "initial", role: "assistant", text: INITIAL_MESSAGE },
  ]);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  // Sync AI SDK messages with local messages
  useEffect(() => {
    if (messages.length > 0) {
      const aiMessages: LocalMessage[] = messages.map((m) => ({
        id: m.id,
        role: m.role as "user" | "assistant",
        text:
          m.parts
            ?.filter(
              (p): p is { type: "text"; text: string } => p.type === "text"
            )
            .map((p) => p.text)
            .join("") || "",
      }));
      setLocalMessages([
        { id: "initial", role: "assistant", text: INITIAL_MESSAGE },
        ...aiMessages,
      ]);
    }
  }, [messages]);

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [localMessages]);

  // Listen for custom event to open chat
  useEffect(() => {
    const handleOpenChat = () => setChatOpen(true);
    window.addEventListener("openChat", handleOpenChat);
    return () => window.removeEventListener("openChat", handleOpenChat);
  }, []);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  const renderMessage = (text: string) => {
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



  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setChatOpen((v) => !v)}
        style={{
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
          fontFamily: "var(--font-dm-sans), sans-serif",
          boxShadow: "0 4px 20px rgba(31,61,43,0.4)",
        }}
        aria-label="Abrir chat com Sofia"
      >
        <span>🤖</span>
        <span>Sofia IA</span>
        {!chatOpen && (
          <span
            style={{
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
            }}
          >
            1
          </span>
        )}
      </button>

      {/* Chat Window */}
      {chatOpen && (
        <div
          style={{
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
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #1f3d2b, #2d5a3e)",
              padding: "1rem 1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(232,192,122,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                border: "2px solid rgba(232,192,122,0.5)",
              }}
            >
              🤖
            </div>
            <div style={{ flex: 1 }}>
              <span
                style={{
                  fontWeight: 700,
                  color: "#fff",
                  fontSize: "0.95rem",
                  display: "block",
                }}
              >
                Sofia — Assistente CleanSofa Algarve
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.65)",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#4ade80",
                    display: "inline-block",
                  }}
                />
                Online agora
              </span>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                fontSize: "1.3rem",
                cursor: "pointer",
                padding: "4px",
              }}
              aria-label="Fechar chat"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              background: "#faf8f4",
            }}
          >
            {localMessages.map((m) => (
              <div
                key={m.id}
                style={
                  m.role === "assistant"
                    ? {
                        alignSelf: "flex-start",
                        background: "#fff",
                        border: "1px solid #e8e2d6",
                        borderRadius: "16px 16px 16px 4px",
                        padding: "10px 14px",
                        maxWidth: "80%",
                        fontSize: "0.875rem",
                        color: "#333",
                        lineHeight: 1.6,
                      }
                    : {
                        alignSelf: "flex-end",
                        background: "#1f3d2b",
                        borderRadius: "16px 16px 4px 16px",
                        padding: "10px 14px",
                        maxWidth: "80%",
                        fontSize: "0.875rem",
                        color: "#fff",
                        lineHeight: 1.6,
                      }
                }
              >
                {renderMessage(m.text)}
              </div>
            ))}
            {isLoading && (
              <div
                style={{
                  alignSelf: "flex-start",
                  background: "#fff",
                  border: "1px solid #e8e2d6",
                  borderRadius: "16px",
                  padding: "10px 16px",
                  fontSize: "0.8rem",
                  color: "#999",
                }}
              >
                <span>Sofia está a escrever</span>{" "}
                <span style={{ letterSpacing: "2px" }}>•••</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              padding: "0.75rem",
              borderTop: "1px solid #e8e2d6",
              background: "#fff",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Escreva a sua mensagem..."
              style={{
                flex: 1,
                border: "1px solid #ddd",
                borderRadius: "20px",
                padding: "9px 16px",
                fontSize: "0.875rem",
                outline: "none",
                fontFamily: "var(--font-dm-sans), sans-serif",
                color: "#333",
              }}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              style={{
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
              }}
              aria-label="Enviar mensagem"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
