// Conteúdo real do negócio (sem o exagero de marketing da página antiga).
// Cada item recebe uma cor do espectro — o acento raro da marca.

export type Service = {
  id: string;
  index: string;
  icon: string; // id em Icons.tsx
  title: string;
  desc: string;
  tags: string[];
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
  id: string;
  index: string;
  icon: string; // id em Icons.tsx
  title: string;
  desc: string;
  color: string;
};

export const SERVICES: Service[] = [
  {
    id: "landing-page",
    index: "01",
    icon: "browser",
    title: "Landing Page",
    desc: "Página que vende, no ar em dias.",
    tags: ["Design", "Conversão"],
    color: "#ff3b6b",
  },
  {
    id: "sistemas",
    index: "02",
    icon: "agent",
    title: "Sistemas de gestão e automação",
    desc: "Soluções personalizadas para suas necessidades específicas.",
    tags: ["Agentes de IA", "Automação"],
    color: "#a83bff",
  },
  {
    id: "whatsapp-bot",
    index: "03",
    icon: "chat",
    title: "Bot de WhatsApp",
    desc: "Atende, agenda e responde — sozinho, 24/7.",
    tags: ["Atendimento", "Agendamento"],
    color: "#3bffa8",
  },
  {
    id: "analytics",
    index: "04",
    icon: "chart",
    title: "Analytics Preditivo",
    desc: "Antecipa demanda, detecta anomalias, gera relatórios.",
    tags: ["ML", "Dashboard"],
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
  {
    id: "diagnostico",
    index: "01",
    icon: "search",
    title: "Diagnóstico",
    desc: "Onde automatizar primeiro.",
    color: "#3b9eff",
  },
  {
    id: "design",
    index: "02",
    icon: "layers",
    title: "Design",
    desc: "A solução, dentro do seu stack.",
    color: "#a83bff",
  },
  {
    id: "implantacao",
    index: "03",
    icon: "rocket",
    title: "Implantação",
    desc: "No ar, com testes e monitoramento.",
    color: "#ffb03b",
  },
  {
    id: "evolucao",
    index: "04",
    icon: "loop",
    title: "Evolução",
    desc: "Medimos e ajustamos com o uso.",
    color: "#3bffa8",
  },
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

/**
 * Pseudo-aleatório determinístico a partir de um índice + "sal".
 * Mesmo valor no servidor e no cliente — evita hydration mismatch no Next.
 * Retorna 0..1.
 */
export function seeded(i: number, salt: number) {
  const s = Math.sin((i + 1) * salt * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}
