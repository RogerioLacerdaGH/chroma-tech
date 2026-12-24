// Conteúdo real do negócio (sem o exagero de marketing da página antiga).
// Cada item recebe uma cor do espectro, usada chapada.

export type Service = {
  id: "whatsapp-bot" | "sistemas" | "landing-page" | "analytics"; // cena em ServiceScenes.tsx
  title: string;
  /** nome de uma palavra, para os botões embaixo do carrossel */
  short: string;
  desc: string;
  color: string;
};

export type Client = {
  id: string;
  name: string;
  segment: string;
  desc: string;
  url: string;
  /** print do site, caminho dentro de /public — passe por `asset()` para usar */
  shot: string;
  tags: string[];
  color: string;
};

export type Step = {
  id: "conversa" | "desenho" | "no-ar" | "melhora"; // cena em ProcessFlow.tsx
  title: string;
  color: string;
};

// a imagem do card conta a história; o texto é só a legenda dela
export const SERVICES: Service[] = [
  {
    id: "whatsapp-bot",
    title: "Robô de WhatsApp",
    short: "WhatsApp",
    desc: "Conversa como gente, 24 horas.",
    color: "#3bffa8",
  },
  {
    id: "sistemas",
    title: "Sistema completo",
    short: "Sistema",
    desc: "Nota fiscal, estoque e vendas juntos.",
    color: "#a83bff",
  },
  {
    id: "landing-page",
    title: "Site que vende",
    short: "Site",
    desc: "Bonito, rápido e no ar em dias.",
    color: "#ff3b6b",
  },
  {
    id: "analytics",
    title: "Previsão com IA",
    short: "Previsão",
    desc: "Saiba o que vai faltar antes de faltar.",
    color: "#ffb03b",
  },
];

export const CLIENTS: Client[] = [
  {
    id: "sylvio-santos",
    name: "Sylvio Santos",
    segment: "Segurança eletrônica · Caruaru-PE",
    desc: "Landing page para instalação e venda de câmeras, alarmes e cercas elétricas, com agendamento de visita técnica direto no WhatsApp.",
    url: "https://rogeriolacerdagh.github.io/sylviosantos/",
    shot: "/images/clientes/sylviosantos.webp",
    tags: ["Landing Page", "Design", "WhatsApp"],
    color: "#ff3b6b",
  },
];

export const STEPS: Step[] = [
  { id: "conversa", title: "Você conta o problema", color: "#ff3b6b" },
  { id: "desenho", title: "A gente desenha", color: "#ffb03b" },
  { id: "no-ar", title: "Entra no ar", color: "#3b9eff" },
  { id: "melhora", title: "Melhora com o uso", color: "#3bffa8" },
];

export const WHATSAPP_URL = "https://wa.me/5581996577835";

/**
 * Prefixa um arquivo de /public com o basePath do deploy.
 * O Next só faz isso sozinho em next/image — num `<img src>` comum o caminho
 * sai cru e no GitHub Pages (site em /<repo>/) a imagem volta 404.
 */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/** Produto das demonstrações. Foto CC0 de Imani Bahati (Wikimedia Commons),
 *  com o logo do fabricante removido e o fundo estourado em branco. */
export const DEMO_PHOTO = "/images/demo/tenis.webp";

/**
 * Pseudo-aleatório determinístico a partir de um índice + "sal".
 * Mesmo valor no servidor e no cliente — evita hydration mismatch no Next.
 * Retorna 0..1.
 */
export function seeded(i: number, salt: number) {
  const s = Math.sin((i + 1) * salt * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}
