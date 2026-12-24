import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// endereço público: imagem de compartilhamento só funciona com URL absoluta
const SITE_URL = "https://rogeriolacerdagh.github.io/chroma-tech/";
const TITLE = "Chroma Tech: robô de WhatsApp, sistemas e sites";
const DESCRIPTION =
  "Atende, vende, cobra e emite a nota sozinho. Fale direto com o Rogério no WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Chroma Tech",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}images/og.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Seu WhatsApp atende e vende sozinho.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* roda durante o parse do HTML, antes do primeiro paint: se a intro
            vai tocar (mesma condição de Intro.tsx), cobre a tela de preto
            via html[data-intro] até o overlay da intro montar por cima.
            O timeout é failsafe caso o JS da intro nunca chegue a montar. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem("chroma-intro")==="1")return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var d=document.documentElement;d.setAttribute("data-intro","veil");setTimeout(function(){d.removeAttribute("data-intro")},10000)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
