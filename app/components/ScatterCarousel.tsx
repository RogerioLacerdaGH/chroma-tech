"use client";

import { useCallback, useEffect, useState } from "react";
import { SERVICES, seeded } from "./content";
import { ServiceCard } from "./Cards";

// estilo com CSS custom properties (evita reclamação de tipo do TS)
type Vars = React.CSSProperties & Record<string, string>;

/**
 * Carrossel "Scatter" (screenshot 1 do template do Anton Drukarov).
 * Uma carta central em foco; as demais espalhadas ao redor em profundidades,
 * escalas e ângulos variados, flutuando. Navegar troca o foco e o enxame
 * inteiro se reorganiza. Clique numa carta espalhada para focá-la.
 *
 * Sem "agentes do Framer": é só transform 3D + rank circular em relação à ativa.
 */

// Slot 0 = foco (centro). Slots 1..5 = posições de dispersão (%, do tamanho da carta).
const SCATTER = [
  { x: 0, y: 0, rot: 0, scale: 1 },
  { x: 72, y: -44, rot: 6, scale: 0.6 },
  { x: 86, y: 42, rot: -6, scale: 0.52 },
  { x: -80, y: 48, rot: 6, scale: 0.52 },
  { x: -90, y: -22, rot: -8, scale: 0.58 },
  { x: -28, y: -56, rot: 10, scale: 0.48 },
];

export function ScatterCarousel() {
  const n = SERVICES.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // rank circular: 0 = ativa (foco), 1..n-1 = distância à frente
  const rankOf = (i: number) => (i - active + n) % n;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative mx-auto h-[620px] w-full max-w-4xl"
        style={{ perspective: "1400px" }}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Serviços espalhados"
      >
        {SERVICES.map((service, i) => {
          const r = rankOf(i);
          const focus = r === 0;
          const slot = SCATTER[r] ?? SCATTER[SCATTER.length - 1];

          // deriva orgânica única por carta (foco flutua menos, pra ler bem)
          const k = focus ? 0.4 : 1;
          const dy = (7 + seeded(i, 2.3) * 6).toFixed(2); // 7–13s (vertical)
          const dx = (9 + seeded(i, 5.7) * 6).toFixed(2); // 9–15s (horizontal)
          const ay = ((10 + seeded(i, 9.1) * 16) * k).toFixed(1);
          const ax = ((8 + seeded(i, 3.4) * 14) * k).toFixed(1);
          const ar = ((seeded(i, 7.7) - 0.5) * 7 * k).toFixed(2);
          const ely = (-seeded(i, 4.2) * 12).toFixed(2); // fases desencontradas
          const elx = (-seeded(i, 6.6) * 12).toFixed(2);
          const layerY: Vars = {
            "--ay": `${ay}px`,
            "--dy": `${dy}s`,
            "--ely": `${ely}s`,
          };
          const layerX: Vars = {
            "--ax": `${ax}px`,
            "--ar": `${ar}deg`,
            "--dx": `${dx}s`,
            "--elx": `${elx}s`,
          };
          const style: React.CSSProperties = {
            transform: `translate(-50%, -50%) translate(${slot.x}%, ${slot.y}%) scale(${slot.scale}) rotate(${slot.rot}deg)`,
            zIndex: focus ? 60 : 30 - r,
            opacity: focus ? 1 : 0.5,
            filter: focus ? "none" : "brightness(0.62) saturate(0.9)",
            transition:
              "transform 2.2s cubic-bezier(0.22,1,0.36,1), opacity 1.6s ease, filter 1.6s ease",
          };
          return (
            <button
              key={service.id}
              type="button"
              aria-label={`${service.title}${focus ? " (em foco)" : ""}`}
              aria-current={focus}
              onClick={() => setActive(i)}
              tabIndex={focus ? 0 : -1}
              className="absolute top-1/2 left-1/2 h-[380px] w-[280px] cursor-pointer rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              style={style}
            >
              <div className="drift-y h-full w-full" style={layerY}>
                <div className="drift-x h-full w-full" style={layerX}>
                  <ServiceCard service={service} delay={`${i * 0.7}s`} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <Arrow dir="left" onClick={() => go(-1)} />
        <div className="flex items-center gap-2">
          {SERVICES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Ir para ${p.title}`}
              onClick={() => setActive(i)}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === active ? 26 : 8,
                background: i === active ? p.color : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
        <Arrow dir="right" onClick={() => go(1)} />
      </div>
    </div>
  );
}

function Arrow({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Anterior" : "Próximo"}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
