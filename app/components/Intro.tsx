"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

/**
 * Intro de abertura: tela preta, um prisma de vidro girando devagar com o
 * espectro da marca já embutido no shader; depois o véu abre e revela o site.
 *
 * SINCRONIA: o flash CSS e os timers do véu só disparam a partir do PRIMEIRO
 * frame renderizado do WebGL (onReady) — assim o carregamento do chunk ogl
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

// só roda no cliente (a IntroGate carrega este componente com ssr: false),
// então já dá pra ler sessão/reduced-motion direto, sem precisar de effect
const shouldSkipIntro = () => {
  const seen = sessionStorage.getItem("chroma-intro") === "1";
  const reduce = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  return seen || reduce;
};

export function Intro() {
  const [skipIntro] = useState(shouldSkipIntro);
  const [done, setDone] = useState(skipIntro);
  const [leaving, setLeaving] = useState(false);
  const [play] = useState(!skipIntro); // só monta o WebGL se for tocar
  const [ready, setReady] = useState(false); // primeiro frame WebGL na tela

  // conduz as fases de html[data-intro] (ver globals.css): no leaving o
  // véu preto de trás vira "reveal" (fundo do site aparece, entradas ainda
  // seguradas); no done o atributo cai e a cascata dispara à vista
  useEffect(() => {
    const d = document.documentElement;
    if (done) d.removeAttribute("data-intro");
    else if (leaving && d.hasAttribute("data-intro"))
      d.setAttribute("data-intro", "reveal");
  }, [leaving, done]);

  // marca a sessão e trava o scroll enquanto a intro toca
  useEffect(() => {
    if (!play) return;
    try {
      sessionStorage.setItem("chroma-intro", "1");
    } catch {}
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [play]);

  // primeiro frame WebGL: dispara flash e timers do véu
  const handleReady = useCallback(() => {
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
        {play && <IntroScene onReady={handleReady} />}
      </div>

      {/* flash no impacto — a animação só arma quando a cena está pronta */}
      <div className={`intro-flash ${ready ? "go" : ""}`} />

      {/* rodapé gigante: entra depois de luz -> refração.
          "chroma" leva o espectro (chroma = cor, faz sentido literal) e
          "tech" fica no branco do site — cor é acento, o prisma é quem brilha. */}
      <div className={`intro-footer ${ready ? "go" : ""}`} aria-hidden>
        <span className="spectrum-text">chroma</span> tech
      </div>

      <button type="button" className="intro-skip" onClick={skip}>
        pular intro
      </button>
    </div>
  );
}
