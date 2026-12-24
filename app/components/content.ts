// Conteúdo real do negócio (sem o exagero de marketing da página antiga).
// Cada item recebe uma cor do espectro, usada chapada.

export type Service = {
  id: "whatsapp-bot" | "sistemas" | "landing-page" | "analytics"; // cena em ServiceScenes.tsx
  title: string;
  desc: string;
  color: string;
  /** botão ao lado do carrossel e a mensagem que ele deixa pronta */
  cta: string;
  message: string;
};

export type Client = {
  id: string;
  name: string;
  desc: string;
  /** null enquanto o site estiver fora do ar: o cartão fica sem o botão */
  url: string | null;
  /** print do site, caminho dentro de /public — passe por `asset()` para usar */
  shot: string;
  color: string;
};

export type Step = {
  id: "conversa" | "desenho" | "no-ar" | "melhora"; // cena em ProcessFlow.tsx
  title: string;
  desc: string;
  color: string;
};

// a imagem do card conta a história; o texto é só a legenda dela
export const SERVICES: Service[] = [
  {
    id: "whatsapp-bot",
    title: "Robô de WhatsApp",
    desc: "Conversa como gente, 24 horas.",
    color: "#3bffa8",
    cta: "Quero um robô de WhatsApp",
    message: "Oi, Rogério! Vi o site da Chroma e quero um robô de WhatsApp.",
  },
  {
    id: "sistemas",
    title: "Sistema completo",
    desc: "Nota fiscal, estoque e vendas juntos.",
    color: "#ad46ff",
    cta: "Quero um sistema",
    message: "Oi, Rogério! Vi o site da Chroma e quero um sistema para a minha empresa.",
  },
  {
    id: "landing-page",
    title: "Site que vende",
    desc: "Bonito, rápido e no ar em dias.",
    color: "#ff3b6b",
    cta: "Quero um site",
    message: "Oi, Rogério! Vi o site da Chroma e quero um site.",
  },
  {
    id: "analytics",
    title: "Previsão com IA",
    desc: "Saiba o que vai faltar antes de faltar.",
    color: "#ffb03b",
    cta: "Quero prever minhas vendas",
    message: "Oi, Rogério! Vi o site da Chroma e quero prever as minhas vendas.",
  },
];

export const CLIENTS: Client[] = [
  {
    id: "sylvio-santos",
    name: "Sylvio Santos Segurança Eletrônica",
    desc: "Instala câmeras, alarmes e cercas elétricas. O site mostra os serviços e já marca a visita técnica pelo WhatsApp.",
    // some se o repositório voltar a ser privado (o Pages gratuito exige público)
    url: "https://rogeriolacerdagh.github.io/sylviosantos/",
    shot: "/images/clientes/sylviosantos.webp",
    color: "#ffb03b",
  },
];

export const STEPS: Step[] = [
  { id: "conversa", title: "Você conta o problema", desc: "Um papo no WhatsApp já basta para começar.", color: "#ff3b6b" },
  { id: "desenho", title: "A gente desenha", desc: "Você vê como vai ficar e diz o que mudar.", color: "#ffb03b" },
  { id: "no-ar", title: "Entra no ar", desc: "O robô começa a atender os seus clientes.", color: "#3b9eff" },
  { id: "melhora", title: "Melhora com o uso", desc: "As conversas reais mostram o que ajustar.", color: "#3bffa8" },
];

const WHATSAPP_NUMBER = "5581996577835";
export const PHONE_LABEL = "(81) 99657-7835";

/** Link do WhatsApp com a mensagem já escrita: o Rogério sabe do que se trata. */
export function whatsappUrl(
  message = "Oi, Rogério! Vi o site da Chroma e quero conversar.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Foto do Rogério no contato (quadrada, em /public). null = seção sem foto. */
export const FOUNDER_PHOTO: string | null = null;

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
