import type { NextConfig } from "next";

/* O GitHub Pages serve o projeto em /<repo>/, não na raiz do domínio. Sem
   esse prefixo o HTML aponta para /_next/... e todo o CSS/JS volta 404 — a
   página abre "pelada". O valor vem do workflow: fica vazio no dev local (e
   deve continuar vazio se um dia entrar domínio próprio, onde o site passa
   a viver na raiz). É inlinado no bundle, então só muda com novo build. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: false,
};

export default nextConfig;
