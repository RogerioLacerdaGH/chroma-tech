"use client";

import dynamic from "next/dynamic";

// a intro depende de sessionStorage/matchMedia para decidir se toca — só
// faz sentido existir no cliente, então nunca deve ser renderizada no SSR
export const IntroGate = dynamic(
  () => import("./Intro").then((m) => m.Intro),
  { ssr: false },
);
