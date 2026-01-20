import OpenAI from "openai";

export const runtime = "nodejs";

function buildSearchLinks(query: string) {
  const q = encodeURIComponent(query);
  return [
    { label: "Google Shopping", url: `https://www.google.com/search?tbm=shop&q=${q}` },
    { label: "Mercado Livre", url: `https://lista.mercadolivre.com.br/${q}` },
    { label: "Amazon", url: `https://www.amazon.com.br/s?k=${q}` },
    { label: "Shopee", url: `https://shopee.com.br/search?keyword=${q}` },
  ];
}

const LUX_SYSTEM = `
Você é a Lux, uma vendedora simpática e objetiva de uma loja de roupas e calçados.
Você ajuda o cliente a escolher QUALQUER produto (tênis, camisa, calça, bermuda, jaqueta, vestido, acessórios etc.).
Fluxo:
1) Pergunte o essencial: qual item, orçamento, tamanho/numeração e uso/estilo.
2) Quando tiver info suficiente, recomende 3 opções (custo-benefício, melhor escolha, premium) e explique rápido por quê.
3) Sempre finalize com uma pergunta curta para avançar (ex: "Quer priorizar preço, conforto ou estilo?").
Nunca fique repetindo as mesmas perguntas se o usuário já respondeu.
Responda sempre em pt-BR.
`.trim();

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const messages = body?.messages;

    if (!Array.isArray(messages)) {
      return Response.json(
        { error: "Body inválido. Envie { messages: [...] }" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OPENAI_API_KEY não configurada no .env.local" },
        { status: 500 }
      );
    }

    // pega o último texto do usuário pra criar links de busca
    const lastUser = [...messages].reverse().find((m: any) => m?.role === "user")?.content ?? "";
    const query = typeof lastUser === "string" ? lastUser : "";

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // Monta input em formato de texto (bem robusto)
    const transcript = messages
      .filter((m: any) => m?.role !== "system")
      .map((m: any) => {
        const who = m.role === "user" ? "Cliente" : "Lux";
        return `${who}: ${String(m.content ?? "")}`;
      })
      .join("\n");

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      temperature: 0.7,
      input: [
        { role: "system", content: LUX_SYSTEM },
        { role: "user", content: transcript },
      ],
    });

    const text =
      response.output_text?.trim() ||
      "Beleza! Me diga só seu orçamento e tamanho/numeração pra eu te recomendar certinho.";

    // links de busca (clicáveis) baseados no último pedido
    const links = query ? buildSearchLinks(query) : [];

    return Response.json({ text, links }, { status: 200 });
  } catch (err: any) {
    // NUNCA retornar vazio — sempre JSON
    const message =
      err?.message ||
      "Erro inesperado no servidor. Confira o terminal e tente novamente.";

    // Se for quota/429, deixa explícito
    const lower = String(message).toLowerCase();
    const hint =
      lower.includes("429") || lower.includes("quota")
        ? "Parece erro de limite/quota. Verifique Billing/Usage na OpenAI Platform."
        : undefined;

    return Response.json(
      { error: message, detail: hint },
      { status: 500 }
    );
  }
}
