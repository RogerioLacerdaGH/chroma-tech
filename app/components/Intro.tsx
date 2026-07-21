"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

/**
 * Intro de abertura: tela preta, um diamante 3D (vidro escuro, arestas brancas)
 * girando devagar; a luz chega da esquerda, bate no prisma e o espectro se abre
 * em leque aquarelado pelo lado direito; depois o véu abre e revela o site.
 *
 * SINCRONIA: o relógio da intro (startRef) só começa a contar no PRIMEIRO frame
 * renderizado do WebGL (onReady). O flash CSS e os timers do véu também são
 * disparados a partir desse instante — assim o carregamento do chunk three.js
 * nunca desalinha o que se vê.
 */
const IntroScene = dynamic(
  () => import("./IntroScene").then((m) => m.IntroScene),
  { ssr: false },
);

// modo tempo-virtual do visual-check (?vt=...): a cena congela num instante,
// então véu e failsafe não podem correr no relógio de parede
const vtMode = () =>
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("vt");

export function Intro() {
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [play, setPlay] = useState(false); // só monta o WebGL se for tocar
  const [ready, setReady] = useState(false); // primeiro frame WebGL na tela
  const startRef = useRef(0);

  // decide se a intro toca (sessão + reduced-motion)
  useEffect(() => {
    const seen =
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem("chroma-intro") === "1";
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (seen || reduce) {
      setDone(true);
      return;
    }
    try {
      sessionStorage.setItem("chroma-intro", "1");
    } catch {}
    setPlay(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // primeiro frame WebGL: âncora do relógio + dispara flash e timers
  const handleReady = useCallback(() => {
    if (startRef.current === 0) startRef.current = performance.now();
    setReady(true);
  }, []);

  // timers do véu contam a partir do ready (não do mount)
  useEffect(() => {
    if (!ready || vtMode()) return;
    const t1 = setTimeout(() => setLeaving(true), 2700);
    const t2 = setTimeout(() => setDone(true), 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [ready]);

  // failsafe: se o WebGL nunca ficar pronto (driver/contexto), libera o site
  useEffect(() => {
    if (!play || ready || vtMode()) return;
    const g = setTimeout(() => {
      setLeaving(true);
      setTimeout(() => setDone(true), 700);
    }, 9000);
    return () => clearTimeout(g);
  }, [play, ready]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  const skip = () => {
    setLeaving(true);
    setTimeout(() => setDone(true), 700);
  };

  // ao terminar, desmonta tudo — inclusive o Canvas (encerra o WebGL)
  if (done) return null;

  return (
    <div
      className={`intro-overlay ${leaving ? "intro-leaving" : ""}`}
      onClick={skip}
      role="presentation"
    >
      <div className={`intro-canvas-wrap ${ready ? "is-ready" : ""}`}>
        {play && <IntroScene start={startRef} onReady={handleReady} />}
      </div>

      {/* flash no impacto — a animação só arma quando a cena está pronta */}
      <div className={`intro-flash ${ready ? "go" : ""}`} />

      {/* rodapé gigante: entra depois de luz -> refração */}
      <div className={`intro-footer ${ready ? "go" : ""}`} aria-hidden>
        CHROMA TECH
      </div>

      <button type="button" className="intro-skip" onClick={skip}>
        pular intro
      </button>
    </div>
  );
}
