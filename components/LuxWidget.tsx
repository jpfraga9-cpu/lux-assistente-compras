"use client";

import { useState } from "react";

export default function LuxWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          position: "fixed",
          right: 18,
          bottom: 18,
          width: 56,
          height: 56,
          borderRadius: 999,
          border: "1px solid rgb(51,51,51)",
          background: "rgb(15,15,15)",
          color: "white",
          cursor: "pointer",
          zIndex: 99999,
          fontWeight: 900,
        }}
        aria-label="Abrir Lux"
        title="Lux"
      >
        L
      </button>

      {/* Janela */}
      {open && (
        <div
          style={{
            position: "fixed",
            right: 18,
            bottom: 86,
            width: 360,
            height: 520,
            borderRadius: 16,
            border: "1px solid rgb(51,51,51)",
            background: "rgb(15,15,15)",
            color: "white",
            zIndex: 99999,
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          {/* Topo */}
          <div
            style={{
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 12px",
              borderBottom: "1px solid rgb(34,34,34)",
              fontWeight: 700,
            }}
          >
            Lux
            <button
              onClick={() => setOpen(false)}
              style={{
                border: "1px solid rgb(51,51,51)",
                background: "transparent",
                color: "white",
                borderRadius: 10,
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </div>

          {/* Conteúdo do chat (demo) */}
          <div style={{ padding: 12, height: "calc(100% - 48px)" }}>
            <div style={{ opacity: 0.9, lineHeight: 1.4 }}>
              <p style={{ margin: 0 }}>
                Oi! Eu sou a <b>Lux</b> 😄
              </p>
              <p style={{ marginTop: 10, opacity: 0.8 }}>
                Me diz: você quer conforto, estilo ou custo-benefício?
              </p>
            </div>

            <div style={{ position: "absolute", left: 18, right: 18, bottom: 16 }}>
              <input
                placeholder="Digite sua mensagem…"
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid rgb(51,51,51)",
                  background: "rgb(20,20,20)",
                  color: "white",
                  outline: "none",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
