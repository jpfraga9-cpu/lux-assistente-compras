"use client";

import React, { useMemo, useState } from "react";

type LinkItem = { label: string; url: string };
type Msg = {
  role: "system" | "user" | "assistant";
  content: string;
  links?: LinkItem[];
};

const LUX_PROMPT =
  "Você é a Lux, uma vendedora simpática e objetiva de uma loja de roupas e calçados. " +
  "Você atende como loja real: faz poucas perguntas, entende o que o cliente quer (qualquer produto: tênis, camisas, calças, jaquetas, vestidos, acessórios etc.), " +
  "e só pergunta o essencial (orçamento, tamanho e estilo/uso). " +
  "Quando já tiver informações suficientes, recomenda 3 opções (custo-benefício, melhor escolha, premium) e pergunta se o cliente quer priorizar preço, conforto ou estilo.";

export default function Home() {
  const initialMessages = useMemo<Msg[]>(
    () => [
      { role: "system", content: LUX_PROMPT },
      {
        role: "assistant",
        content:
          "Oi! Eu sou a Lux 😄\nO que você quer comprar hoje (tênis, camisa, calça, jaqueta, vestido…) e qual é seu orçamento?",
      },
    ],
    []
  );

  const [messages, setMessages] = useState<Msg[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const nextMessages: Msg[] = [...messages, { role: "user", content: input.trim() }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.detail || data?.error || `HTTP ${res.status}`);
      }

      const assistantMsg: Msg = {
        role: "assistant",
        content: data?.text ?? "Desculpa, deu ruim aqui. Tenta de novo.",
        links: Array.isArray(data?.links) ? data.links : [],
      };

      setMessages([...nextMessages, assistantMsg]);
    } catch (err: any) {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "⚠️ Deu erro aqui do meu lado.\n" +
            (err?.message ? `Detalhe: ${err.message}` : "Tenta novamente em alguns segundos."),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0b0b",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ width: "min(900px, 95vw)" }}>
        <h1 style={{ margin: "0 0 16px 0", fontSize: 20 }}>Lux — Assistente de Compras</h1>

        <div
          style={{
            border: "1px solid #333",
            borderRadius: 12,
            padding: 16,
            height: "60vh",
            overflowY: "auto",
            background: "#070707",
            whiteSpace: "pre-wrap",
          }}
        >
          {messages
            .filter((m) => m.role !== "system")
            .map((m, idx) => (
              <div key={idx} style={{ marginBottom: 12 }}>
                <div style={{ opacity: 0.9, fontSize: 14, lineHeight: 1.4 }}>
                  <b>{m.role === "user" ? "Você" : "Lux"}:</b> {m.content}
                </div>

                {/* Links clicáveis */}
                {m.links?.length ? (
                  <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {m.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          padding: "6px 10px",
                          border: "1px solid #444",
                          borderRadius: 999,
                          textDecoration: "none",
                          color: "white",
                          fontSize: 12,
                          background: "#111",
                        }}
                      >
                        🔗 {l.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

          {loading ? (
            <div style={{ opacity: 0.8, fontSize: 14 }}>
              <b>Lux:</b> digitando…
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Digite sua mensagem…"
            style={{
              flex: 1,
              padding: "12px 14px",
              borderRadius: 10,
              border: "1px solid #333",
              background: "#0f0f0f",
              color: "white",
              outline: "none",
            }}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            style={{
              padding: "12px 16px",
              borderRadius: 10,
              border: "1px solid #333",
              background: loading || !input.trim() ? "#222" : "#1a1a1a",
              color: "white",
              cursor: loading || !input.trim() ? "not-allowed" : "pointer",
            }}
          >
            Enviar
          </button>
        </div>

        <div style={{ marginTop: 10, opacity: 0.7, fontSize: 12 }}>
          Dica: aperte Enter para enviar.
        </div>
      </div>
    </main>
  );
}
