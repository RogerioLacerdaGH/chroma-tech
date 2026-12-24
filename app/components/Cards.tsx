import type { Service } from "./content";
import { ServiceScene } from "./ServiceScenes";

/**
 * Carta = tela do produto + legenda curta. Cada serviço tem a sua cor
 * do espectro, chapada, com texto escuro por cima.
 *
 * TIPOGRAFIA EM `em`: a carta muda de tamanho conforme a tela (ver
 * CircularGallery). Quem define a escala é --card-base, o font-size da raiz
 * da carta — texto, ícones e espaçamentos saem todos dele, então nada vaza
 * quando a carta encolhe no celular.
 */
export function ServiceCard({ service }: { service: Service }) {
  const { id, title, desc, color } = service;
  return (
    <div
      className="flex h-full w-full flex-col rounded-2xl p-[0.9em] text-base select-none"
      style={{ fontSize: "var(--card-base, 16px)", background: color }}
    >
      <div className="min-h-0 flex-1">
        <ServiceScene id={id} />
      </div>
      <h3 className="font-display mt-[0.7em] text-[1.45em] leading-tight font-bold">
        {title}
      </h3>
      <p className="mt-[0.3em] mb-[0.2em] text-[0.98em] leading-snug font-medium">
        {desc}
      </p>
    </div>
  );
}
