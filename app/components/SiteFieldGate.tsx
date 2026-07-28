"use client";

import dynamic from "next/dynamic";

// WebGL + matchMedia: só existe no cliente
export const SiteFieldGate = dynamic(
  () => import("./SiteField").then((m) => m.SiteField),
  { ssr: false },
);
