import { CircularGallery } from "./components/CircularGallery";
import { ProcessFlow } from "./components/ProcessFlow";
import { IntroGate } from "./components/IntroGate";
import { SiteFieldGate } from "./components/SiteFieldGate";
import { Icon } from "./components/Icons";
import { SERVICES, WHATSAPP_URL } from "./components/content";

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a href="#top" className="flex min-w-0 items-center gap-2 py-1 sm:gap-2.5">
          <Prism />
          {/* no celular o nome encolhe para o botão de WhatsApp caber na
              mesma linha sem empurrar o header para fora da tela */}
          <span className="font-display truncate text-[1rem] font-semibold tracking-tight lowercase sm:text-lg">
            <span className="spectrum-text">chroma</span> tech.dev
          </span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-[12px] tracking-[0.15em] text-muted md:flex">
          <a href="#servicos" className="rgb-split transition hover:text-text">
            SERVIÇOS
          </a>
          <a href="#processo" className="rgb-split transition hover:text-text">
            PROCESSO
          </a>
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] whitespace-nowrap transition hover:border-white/40 sm:px-4 sm:text-[12px] sm:tracking-[0.15em]"
        >
          WHATSAPP →
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const stats = [
    ["< 2 sem", "Primeiro agente no ar"],
    ["0", "Intermediários"],
    ["24/7", "Sem intervenção manual"],
  ];
  return (
    <section
      id="top"
      /* svh (e não vh) porque no celular a barra do navegador entra e sai:
         com 100vh o conteúdo fica sempre um pedaço abaixo da dobra.
         overflow-x-clip, não overflow-hidden — este último cortava o fim
         dos diferenciais quando o conteúdo passava da altura da tela. */
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-5 pt-24 pb-16 sm:px-6 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div>
          <p className="rise font-mono text-[11px] tracking-[0.25em] text-muted sm:text-[12px] sm:tracking-[0.3em]">
            CHROMA TECH · AGENTES DE IA & AUTOMAÇÃO
          </p>
          <h1
            className="kinetic mt-5 sm:mt-6"
            style={{ fontSize: "clamp(2.1rem, 7.4vw, 7rem)" }}
          >
            <span className="rise block" style={{ animationDelay: "0.05s" }}>
              Agentes de IA, automações e sistemas
            </span>
            <span
              className="rise block spectrum-text"
              style={{ animationDelay: "0.15s" }}
            >
              que trabalham por você.
            </span>
          </h1>
          <div className="mt-8 flex max-w-2xl flex-col gap-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
            <p
              className="rise max-w-md text-[1rem] leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "0.25s" }}
            >
              Agentes, chatbots e sistemas sob medida, direto com quem
              constrói.
            </p>
            <a
              href="#servicos"
              className="rise group inline-flex items-center gap-3 self-start py-1 font-mono text-[13px] tracking-[0.15em] whitespace-nowrap"
              style={{ animationDelay: "0.35s" }}
            >
              <span className="rgb-split">VER OS SERVIÇOS</span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition group-hover:translate-y-1 group-hover:border-white/50">
                ↓
              </span>
            </a>
          </div>

          {/* diferenciais honestos (não são métricas de resultado inventadas).
              Em 3 colunas já no celular: empilhados eles sozinhos passavam de
              240px e empurravam metade da dobra para fora da tela. */}
          <div
            className="rise mt-10 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/8 pt-7 sm:mt-14 sm:gap-8 sm:pt-8"
            style={{ animationDelay: "0.45s" }}
          >
            {stats.map(([big, label]) => (
              <div key={big}>
                <div className="font-display spectrum-text text-[1.4rem] leading-none font-bold sm:text-4xl md:text-5xl">
                  {big}
                </div>
                <div className="mt-2 text-[11px] leading-snug text-muted sm:mt-1 sm:text-sm">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* depois do conteúdo no DOM = pintado por cima dele: o chiado passa
          sobre o texto, como numa TV mal sintonizada */}
      <div className="tv-static" aria-hidden />
    </section>
  );
}

function Marquee() {
  const words = [
    "AUTOMAÇÕES",
    "AGENTES DE IA",
    "SOFTWARE",
    "GESTÃO",
    "AGENDAS",
    "SISTEMAS",
    "CHATBOTS",
    "RPA",
  ];
  return (
    /* overflow-hidden é OBRIGATÓRIO: o trilho tem ~3400px de largura e, sem
       ninguém recortando, o Chrome Android estica o viewport de layout até
       caber tudo — o celular passa a renderizar a página no layout de
       desktop e mostra só um pedaço dela. */
    <div className="overflow-hidden border-y border-white/5 py-5 sm:py-6">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="kinetic px-6 text-2xl text-white/80 sm:px-8 sm:text-4xl">
                  {w}
                </span>
                <span className="text-xl" style={{ color: "#3bffa8" }}>
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({
  index,
  kicker,
  title,
  desc,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  desc: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-6 md:mb-14">
      <div className="flex items-baseline gap-3 sm:gap-4">
        <span className="font-mono text-sm text-muted">{index}</span>
        <hr className="spectrum-rule flex-1" />
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted sm:text-[12px] sm:tracking-[0.25em]">
          {kicker}
        </span>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:mt-6 md:flex-row md:items-end md:justify-between md:gap-4">
        <h2
          className="kinetic max-w-2xl"
          style={{ fontSize: "clamp(1.8rem, 5vw, 3.6rem)" }}
        >
          {title}
        </h2>
        <p className="max-w-sm text-sm text-muted sm:text-[1rem]">{desc}</p>
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="py-20 sm:py-28">
      <SectionHead
        index="01"
        kicker="SERVIÇOS"
        title={
          <>
            O que a Chroma <span className="spectrum-text">constrói.</span>
          </>
        }
        desc="Quatro frentes, do site ao sistema por trás dele."
      />
      <CircularGallery />
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="processo" className="py-20 sm:py-28">
      <SectionHead
        index="02"
        kicker="COMO FUNCIONA"
        title={
          <>
            Da ideia ao ar, <span className="spectrum-text">em semanas.</span>
          </>
        }
        desc="Da ideia ao ar, em quatro etapas."
      />
      <ProcessFlow />
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted sm:text-[12px] sm:tracking-[0.25em]">
          VAMOS CONVERSAR
        </p>
        <h2
          className="kinetic mt-5 max-w-4xl sm:mt-6"
          style={{ fontSize: "clamp(1.75rem, 5vw, 3.6rem)" }}
        >
          Tem um processo repetitivo que{" "}
          <span className="spectrum-text">dá pra automatizar?</span>
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed text-muted sm:mt-6 sm:text-lg">
          Mensagem no WhatsApp, o Rogério responde pessoalmente. Sem
          compromisso, NDA se precisar.
        </p>
        {/* no celular o botão ocupa a linha inteira: é a ação principal da
            página e vira um alvo de toque que não tem erro */}
        <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-text px-7 py-3.5 font-mono text-[13px] font-semibold tracking-[0.1em] text-base transition hover:opacity-90 sm:py-3"
          >
            MANDAR MENSAGEM →
          </a>
          <a
            href="#servicos"
            className="rgb-split py-2 text-center font-mono text-[13px] tracking-[0.1em] text-muted transition hover:text-text sm:py-0"
          >
            VER OS SERVIÇOS
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      {/* No celular o rodapé fica reduzido ao essencial: marca, contato e
          copyright. A tagline repete o que o hero já disse e a lista de
          serviços repete a seção logo acima — num scroll de telefone as duas
          só empurram o contato para longe. Corte no md porque é onde as três
          colunas empilham; acima disso o rodapé completo continua igual. */}
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-7 md:grid-cols-[2fr_1fr_1fr] md:gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <Prism />
              <span className="font-display text-lg font-semibold lowercase">
                chroma
              </span>
            </div>
            <p className="mt-4 hidden max-w-xs text-sm leading-relaxed text-muted md:block">
              Agentes de IA, automações e sistemas sob medida.
            </p>
          </div>
          <div className="hidden md:block">
            <h4 className="font-mono text-[11px] tracking-[0.2em] text-muted">
              SERVIÇOS
            </h4>
            <ul className="mt-3 flex flex-col text-sm text-muted">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#servicos"
                    className="inline-block py-1.5 transition hover:text-text"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[11px] tracking-[0.2em] text-muted">
              CONTATO
            </h4>
            <ul className="mt-3 flex flex-col text-sm text-muted">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 transition hover:text-text"
                >
                  WhatsApp →
                </a>
              </li>
              <li className="flex items-center gap-2 py-1.5">
                <Icon id="pin" className="h-4 w-4 shrink-0" />
                Caruaru - PE
                <Icon
                  id="cactus"
                  color="#3bffa8"
                  className="h-[18px] w-[18px] shrink-0"
                />
              </li>
            </ul>
          </div>
        </div>
        <hr className="spectrum-rule mt-8 md:mt-14" />
        <div className="mt-5 flex flex-col gap-2 font-mono text-[11px] tracking-[0.15em] text-muted sm:mt-6 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} CHROMA TECH</span>
          <span>AGENTES DE IA · AUTOMAÇÃO · SISTEMAS</span>
        </div>
      </div>
    </footer>
  );
}
