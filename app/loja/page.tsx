"use client";

import Link from "next/link";

const products = Array.from({ length: 20 }).map((_, i) => ({
  id: `calcado-${i + 1}`,
  title: `Calçado Confort ${i + 1}`,
  brand: ["Topper", "Moleca", "Olympikus", "Genérico"][i % 4],
  price: (99.9 + i * 8).toFixed(2),
  rating: (3.8 + (i % 3) * 0.4).toFixed(1),
  img: `https://picsum.photos/seed/calcado-${i + 1}/400/400`,
}));

export default function LojaPage() {
  return (
    <div style={{ background: "#ffffff", color: "#111", minHeight: "100vh" }}>
      {/* TOPO */}
      <header
        style={{
          background: "#131921",
          color: "white",
          padding: 12,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <strong style={{ fontSize: 18 }}>LojaFake</strong>

        <input
          defaultValue="calçados"
          style={{
            flex: 1,
            height: 36,
            borderRadius: 6,
            border: "none",
            padding: "0 10px",
          }}
        />

        <button
          style={{
            height: 36,
            padding: "0 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Buscar
        </button>
      </header>

      {/* CONTEÚDO */}
      <main
        style={{
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          gap: 16,
          padding: 16,
        }}
      >
        {/* FILTROS */}
        <aside style={{ borderRight: "1px solid #ddd", paddingRight: 12 }}>
          <h3>Filtros</h3>

          <p><b>Gênero</b></p>
          {["Masculino", "Feminino", "Unissex"].map((g) => (
            <label key={g} style={{ display: "block" }}>
              <input type="checkbox" /> {g}
            </label>
          ))}

          <p style={{ marginTop: 12 }}><b>Avaliação</b></p>
          {["4★ ou mais", "3★ ou mais"].map((r) => (
            <label key={r} style={{ display: "block" }}>
              <input type="checkbox" /> {r}
            </label>
          ))}
        </aside>

        {/* PRODUTOS */}
        <section>
          <p style={{ fontSize: 14 }}>
            Exibindo {products.length} resultados para <b>“calçados”</b>
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 14,
              marginTop: 12,
            }}
          >
            {products.map((p) => (
              <Link
                key={p.id}
                href="#"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  border: "1px solid #eee",
                  borderRadius: 10,
                  padding: 10,
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  style={{ width: "100%", borderRadius: 8 }}
                />

                <div style={{ marginTop: 6, fontSize: 13, color: "#555" }}>
                  {p.brand}
                </div>

                <div style={{ fontWeight: "bold", marginTop: 4 }}>
                  {p.title}
                </div>

                <div style={{ fontSize: 13 }}>⭐ {p.rating}</div>

                <div
                  style={{
                    marginTop: 6,
                    fontSize: 18,
                    fontWeight: "bold",
                  }}
                >
                  R$ {p.price}
                </div>

                <button
                  style={{
                    marginTop: 8,
                    width: "100%",
                    padding: 8,
                    borderRadius: 6,
                    border: "1px solid #ddd",
                    cursor: "pointer",
                  }}
                >
                  Adicionar ao carrinho
                </button>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
