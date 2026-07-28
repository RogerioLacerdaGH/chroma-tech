"use client";

import Prism from "./ui/Prism";

/* Intro: prisma de vidro girando devagar, com o espectro (o mesmo leque de
   cor da marca) já embutido no shader do Prism — hueShift e colorFrequency
   ajustados pra abrir bem próximo do gradiente rosa -> verde -> roxo do
   resto do site. onFirstFrame ancora o relógio do véu (Intro.tsx). */
export function IntroScene({ onReady }: { onReady: () => void }) {
  return (
    <Prism
      animationType="rotate"
      timeScale={0.4}
      height={3.8}
      baseWidth={5.5}
      scale={3.4}
      hueShift={0}
      colorFrequency={2.4}
      noise={0.3}
      glow={0.9}
      bloom={0.9}
      transparent
      onFirstFrame={onReady}
    />
  );
}
