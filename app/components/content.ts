// Conteúdo real do negócio (sem o exagero de marketing da página antiga).
// Cada item recebe uma cor do espectro — o acento raro da marca.

export type Service = {
  id: string;
  index: string;
  icon: string;
  title: string;
  desc: string;
  tags: string[];
  color: string;
};

export type Step = {
  id: string;
  index: string;
  title: string;
  desc: string;
  color: string;
};

export const SERVICES: Service[] = [
  {
    id: "agentes",
    index: "01",
    icon: "🤖",
    title: "Agentes de IA Autônomos",
    desc: "Tarefas de ponta a ponta, com decisão própria.",
    tags: ["LLM", "Multi-Agente", "RAG", "Memória"],
    color: "#a83bff",
  },
  {
    id: "whatsapp-vendas",
    index: "02",
    icon: "💬",
    title: "Vendas no WhatsApp",
    desc: "Atendem, negociam e fecham. Você treina.",
    tags: ["WhatsApp API", "Vendas", "NLP", "Treinável"],
    color: "#3bffa8",
  },
  {
    id: "atendimento",
    index: "03",
    icon: "🎧",
    title: "Atendimento Conversacional",
    desc: "Chatbots e voicebots ligados a CRM, ERP e legados.",
    tags: ["Chatbot", "Voz", "Omnichannel"],
    color: "#3b9eff",
  },
  {
    id: "analytics",
    index: "04",
    icon: "📊",
    title: "Analytics Preditivo",
    desc: "Antecipa demanda, detecta anomalias, gera relatórios.",
    tags: ["ML", "Séries Temporais", "Anomalia", "Dashboard"],
    color: "#ffb03b",
  },
  {
    id: "agenda",
    index: "05",
    icon: "🗓️",
    title: "Assistente de Agenda",
    desc: "Marca, lembra e confirma. Calendar e Outlook.",
    tags: ["Agenda", "Google Calendar", "Lembretes"],
    color: "#ff3b6b",
  },
  {
    id: "seguranca",
    index: "06",
    icon: "🛡️",
    title: "Segurança & Compliance",
    desc: "Detecção de fraude, LGPD e proteção de dados.",
    tags: ["LGPD", "Fraude", "Auditoria"],
    color: "#6b7bff",
  },
];

export const STEPS: Step[] = [
  {
    id: "diagnostico",
    index: "01",
    title: "Diagnóstico",
    desc: "Onde automatizar primeiro.",
    color: "#3b9eff",
  },
  {
    id: "design",
    index: "02",
    title: "Design",
    desc: "A solução, dentro do seu stack.",
    color: "#a83bff",
  },
  {
    id: "implantacao",
    index: "03",
    title: "Implantação",
    desc: "No ar, com testes e monitoramento.",
    color: "#ffb03b",
  },
  {
    id: "evolucao",
    index: "04",
    title: "Evolução",
    desc: "Medimos e ajustamos com o uso.",
    color: "#3bffa8",
  },
];

export const WHATSAPP_URL = "https://wa.me/5581996577835";

/**
 * Pseudo-aleatório determinístico a partir de um índice + "sal".
 * Mesmo valor no servidor e no cliente — evita hydration mismatch no Next.
 * Retorna 0..1.
 */
export function seeded(i: number, salt: number) {
  const s = Math.sin((i + 1) * salt * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}
