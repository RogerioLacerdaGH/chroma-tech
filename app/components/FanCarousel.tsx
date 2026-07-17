"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STEPS, seeded } from "./content";
import { StepCard } from "./Cards";

type Vars = React.CSSProperties & Record<string, string>;

/**
 * Carrossel "Fan / Coverflow" (screenshot 2 do template do Anton Drukarov).
 * Cartas grandes inclinadas na mesma direção (rotateY) que se sobrepõem e
 * abrem como um leque. A da frente está nítida; as de trás escalonam para o
 * lado com profundidade. Navegar manda a da frente para o fim do leque.
 * Clique numa carta de trás, arraste ou use as setas.
 */
export function FanCarousel() {
  const n = STEPS.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<number | null>(null);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 6500);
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

  // rank à frente: 0 = ativa (frente do leque), 1..n-1 escalonam para trás/direita
  const rankOf = (i: number) => (i - active + n) % n;

  const onDown = (x: number) => {
    drag.current = x;
    setPaused(true);
  };
  const onUp = (x: number) => {
    if (drag.current !== null) {
      const dx = x - drag.current;
      if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    }
    drag.current = null;
    setPaused(false);
  };

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative mx-auto flex h-[560px] w-full max-w-5xl touch-pan-y items-center justify-center"
        style={{ perspective: "1700px" }}
        onMouseDown={(e) => onDown(e.clientX)}
        onMouseUp={(e) => onUp(e.clientX)}
        onTouchStart={(e) => onDown(e.touches[0].clientX)}
        onTouchEnd={(e) => onUp(e.changedTouches[0].clientX)}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Etapas do processo em leque"
      >
        {STEPS.map((step, i) => {
          const r = rankOf(i);
          const style: React.CSSProperties = {
            transform: `translate(-50%, -50%) translateX(${r * 52 - 12}%) translateZ(${-r * 180}px) rotateY(-22deg) scale(${1 - r * 0.05})`,
            zIndex: n - r,
            opacity: r > 3 ? 0 : 1,
            filter: r === 0 ? "none" : `brightness(${1 - r * 0.14})`,
            boxShadow: "0 50px 90px -40px rgba(0,0,0,0.85)",
            transition:
              "transform 2s cubic-bezier(0.22,1,0.36,1), opacity 1.5s ease, filter 1.5s ease",
          };
          return (
            <button
              key={step.id}
              type="button"
              aria-label={`Etapa ${step.index}: ${step.title}${r === 0 ? " (em foco)" : ""}`}
              aria-current={r === 0}
              onClick={() => {
                if (drag.current === null) setActive(i);
              }}
              tabIndex={r === 0 ? 0 : -1}
              className="absolute top-1/2 left-1/2 h-[420px] w-[300px] cursor-pointer rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              style={style}
            >
              <div
                className="drift-y h-full w-full"
                style={
                  {
                    "--ay": `${(7 + seeded(i, 8.2) * 7).toFixed(1)}px`,
                    "--dy": `${(8 + seeded(i, 3.9) * 5).toFixed(2)}s`,
                    "--ely": `${(-seeded(i, 5.1) * 9).toFixed(2)}s`,
                  } as Vars
                }
              >
                <StepCard step={step} delay={`${i * 0.6}s`} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted">
          ARRASTE OU USE AS SETAS →
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {STEPS.map((p, i) => (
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
          <Arrow dir="left" onClick={() => go(-1)} />
          <Arrow dir="right" onClick={() => go(1)} />
        </div>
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
