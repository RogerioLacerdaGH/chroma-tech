import { CircularGallery } from "./components/CircularGallery";
import { Clients } from "./components/Clients";
import { DeliveryHub } from "./components/DeliveryHub";
import { ProcessFlow } from "./components/ProcessFlow";
import { WhatsAppDemo } from "./components/WhatsAppDemo";
import { Icon } from "./components/Icons";
import { IntroGate } from "./components/IntroGate";
import { SiteFieldGate } from "./components/SiteFieldGate";
import {
  asset,
  FOUNDER_PHOTO,
  PHONE_LABEL,
  SERVICES,
  whatsappUrl,
} from "./components/content";

export default function Home() {
  return (
    <>
      <SiteFieldGate />
      <IntroGate />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <ServicesSection />
        <DeliverySection />
        <ClientsSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Prism() {
  // uma aresta por gradiente: a cor circula rosa -> verde -> roxo -> rosa
  // sem re-passar pelo verde na base (um linearGradient único não faz isso)
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path
        d="M3 19 L12 3"
        stroke="url(#pg-l)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12 3 L21 19"
        stroke="url(#pg-r)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M21 19 L3 19"
        stroke="url(#pg-b)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="pg-l"
          x1="3"
          y1="19"
          x2="12"
          y2="3"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ff3b6b" />
          <stop offset="1" stopColor="#3bffa8" />
        </linearGradient>
        <linearGradient
          id="pg-r"
          x1="12"
          y1="3"
          x2="21"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3bffa8" />
          <stop offset="1" stopColor="#a83bff" />
        </linearGradient>
        <linearGradient
          id="pg-b"
          x1="21"
          y1="19"
          x2="3"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#a83bff" />
          <stop offset="1" stopColor="#ff3b6b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-base/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3.5">
        <a href="#top" className="flex min-h-11 min-w-0 items-center gap-2 sm:gap-2.5">
          <Prism />
          {/* no celular o nome encolhe para o botão de WhatsApp caber na
              mesma linha sem empurrar o header para fora da tela */}
          <span className="font-display truncate text-[1rem] font-semibold tracking-tight lowercase sm:text-lg">
            <span className="spectrum-text">chroma</span> tech.dev
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-[0.95rem] text-muted md:flex">
          <a href="#servicos" className="transition hover:text-text">
            Serviços
          </a>
          <a href="#delivery" className="transition hover:text-text">
            Delivery
          </a>
          <a href="#clientes" className="transition hover:text-text">
            Clientes
          </a>
          <a href="#processo" className="transition hover:text-text">
            Como funciona
          </a>
        </nav>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 shrink-0 items-center rounded-full border border-white/15 px-3.5 text-[0.9rem] font-medium whitespace-nowrap transition hover:border-white/40 sm:px-4"
        >
          <span className="whitespace-pre max-[379px]:hidden">Falar no </span>
          WhatsApp
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      /* svh (e não vh) porque no celular a barra do navegador entra e sai:
         com 100vh o conteúdo fica sempre um pedaço abaixo da dobra.
         overflow-x-clip, não overflow-hidden — este último cortaria o que
         passasse da altura da tela. */
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-[5.25rem] pb-14 sm:pt-24 sm:pb-20"
    >
      {/* título -> botão -> demonstração: no celular o botão aparece sem rolar;
          no desktop a demonstração ocupa a coluna da direita inteira */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-12 gap-y-5 px-5 sm:px-6 lg:grid-cols-[1fr_minmax(0,36rem)] lg:gap-y-10">
        <div className="lg:self-end">
          <h1
            className="kinetic"
            style={{ fontSize: "clamp(2.35rem, 5.4vw, 5.2rem)" }}
          >
            <span className="rise block" style={{ animationDelay: "0.05s" }}>
              Seu WhatsApp atende e vende{" "}
            </span>
            <span
              className="rise spectrum-text inline-block pb-[0.08em]"
              style={{ animationDelay: "0.15s" }}
            >
              sozinho.
            </span>
          </h1>
          <p
            className="rise mt-3 max-w-lg text-pretty text-[1rem] leading-relaxed text-muted sm:mt-5 sm:text-xl"
            style={{ animationDelay: "0.25s" }}
          >
            <span className="text-text">
              A IA responde como um ser humano. É impossível distinguir.
            </span>{" "}
            E já vem ligada em tudo que sua empresa usa.
          </p>
        </div>

        <div
          className="rise flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 lg:col-start-1 lg:row-start-2 lg:self-start"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-spec-3 px-7 py-3.5 text-[1rem] font-semibold whitespace-nowrap text-base transition hover:opacity-90"
          >
            <Icon id="whatsapp" className="h-5 w-5" />
            Quero um desses
          </a>
          <a
            href="#servicos"
            className="hidden min-h-11 items-center text-[1rem] text-muted transition hover:text-text sm:inline-flex"
          >
            Ver os serviços
          </a>
        </div>

        <div
          className="rise lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          style={{ animationDelay: "0.3s" }}
        >
          <WhatsAppDemo />
        </div>
      </div>
    </section>
  );
}

/* fita do espectro: cada palavra num bloco de cor chapada, na ordem do arco-
   íris. São 10 palavras (múltiplo de 5) pra emenda do laço não repetir cor. */
function Marquee() {
  const words = [
    "WhatsApp",
    "iFood",
    "Nota fiscal",
    "Estoque",
    "Agenda",
    "99Food",
    "Pagamentos",
    "Planilhas",
    "Sistemas",
    "Sites",
  ];
  return (
    /* overflow-hidden é OBRIGATÓRIO: o trilho tem ~3400px de largura e, sem
       ninguém recortando, o Chrome Android estica o viewport de layout até
       caber tudo — o celular passa a renderizar a página no layout de
       desktop e mostra só um pedaço dela. */
    <div className="overflow-hidden">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {words.map((w, i) => (
              <span
                key={w}
                className="font-display px-7 py-4 text-xl font-bold text-base sm:px-10 sm:py-5 sm:text-3xl"
                style={{ background: `var(--spec-${(i % 5) + 1})` }}
              >
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({
  title,
  desc,
}: {
  title: React.ReactNode;
  desc: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-7xl px-5 sm:px-6 md:mb-12">
      <h2
        className="kinetic max-w-3xl"
        style={{ fontSize: "clamp(1.9rem, 5vw, 3.6rem)" }}
      >
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-[1rem] text-muted sm:mt-4 sm:text-xl">
        {desc}
      </p>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="py-20 sm:py-28">
      <SectionHead
        title="O que a Chroma constrói."
        desc="Do robô no WhatsApp ao sistema inteiro."
      />
      <CircularGallery />
    </section>
  );
}

/* faixa azul de ponta a ponta: tira a seção do escuro e deixa as cores dos
   apps saltarem */
function DeliverySection() {
  return (
    <section id="delivery" className="relative bg-spec-4 py-16 text-base sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-14 gap-y-9 px-5 sm:px-6 lg:grid-cols-[1fr_minmax(0,38rem)]">
        <div>
          <h2
            className="kinetic"
            style={{ fontSize: "clamp(1.9rem, 5vw, 3.6rem)" }}
          >
            iFood e 99Food na mesma tela.
          </h2>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed font-medium sm:mt-5 sm:text-xl">
            O pedido cai sozinho na cozinha, baixa o estoque e sai com nota.
            Chega de tablet para cada aplicativo.
          </p>
          <a
            href={whatsappUrl(
              "Oi, Rogério! Vi o site da Chroma e quero juntar os pedidos do meu delivery.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 flex items-center justify-center gap-2.5 rounded-full bg-base px-7 py-3.5 text-[1rem] font-semibold text-text transition hover:opacity-90 sm:inline-flex"
          >
            <Icon id="whatsapp" className="h-5 w-5" />
            Quero no meu delivery
          </a>
        </div>
        <DeliveryHub />
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clientes" className="py-20 sm:py-28">
      <SectionHead
        title="Feito pela Chroma."
        desc="Site de um cliente, do desenho ao agendamento pelo WhatsApp."
      />
      <Clients />
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="processo" className="py-20 sm:py-28">
      <SectionHead
        title="Da ideia ao ar, em semanas."
        desc="Primeiro robô funcionando em menos de 2 semanas."
      />
      <ProcessFlow />
    </section>
  );
}

/* letreiro de comércio: quem atende e o número, grande */
function ContactSection() {
  return (
    <section id="contato" className="relative bg-spec-3 py-16 text-base sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex items-start justify-between gap-6 sm:gap-16">
          <div>
            <h2
              className="kinetic"
              style={{ fontSize: "clamp(2.1rem, 5vw, 3.6rem)" }}
            >
              Fale direto com o Rogério.
            </h2>
            <p className="mt-4 max-w-[34rem] text-[1.05rem] leading-relaxed font-medium text-pretty sm:mt-5 sm:text-xl">
              Conte o que toma seu tempo todo dia. Sou eu que leio, respondo e
              faço o sistema. Sem compromisso.
            </p>
          </div>
          {FOUNDER_PHOTO && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(FOUNDER_PHOTO)}
              alt="Rogério Lacerda"
              width={480}
              height={480}
              loading="lazy"
              className="aspect-square w-[6.2rem] shrink-0 rounded-2xl object-cover sm:w-60"
            />
          )}
        </div>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display mt-7 block text-[12.1vw] leading-none font-bold tracking-[-0.035em] whitespace-nowrap underline-offset-[0.12em] hover:underline hover:decoration-[0.04em] sm:mt-10 sm:text-[min(11.5vw,10.4rem)]"
        >
          {PHONE_LABEL}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-base px-8 text-[1.05rem] font-semibold text-text transition hover:opacity-90 sm:mt-11 sm:inline-flex"
        >
          <Icon id="whatsapp" className="h-5 w-5" />
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Prism />
              <span className="font-display text-lg font-semibold lowercase">
                chroma
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Robôs de WhatsApp, sistemas e sites sob medida.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text">
              Serviços
            </h4>
            <ul className="mt-3 flex flex-col text-sm text-muted">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#servicos"
                    className="inline-flex min-h-11 items-center transition hover:text-text sm:min-h-8"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text">
              Contato
            </h4>
            <ul className="mt-3 flex flex-col text-sm text-muted">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition hover:text-text sm:min-h-8"
                >
                  {PHONE_LABEL}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/8 pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Chroma Tech</span>
          <span>iFood e 99Food são marcas de seus donos.</span>
        </div>
      </div>
    </footer>
  );
}
