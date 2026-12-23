"use client";

import Prism from "./ui/Prism";

/* Intro: um raio de luz branca atravessa o prisma e sai como o espectro da
   marca. onFirstFrame ancora o relógio do véu (Intro.tsx). */
export function IntroScene({ onReady }: { onReady: () => void }) {
  return <Prism onFirstFrame={onReady} />;
}
