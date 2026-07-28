import { CircularGallery } from "./components/CircularGallery";
import { ProcessFlow } from "./components/ProcessFlow";
import { IntroGate } from "./components/IntroGate";
import { SiteFieldGate } from "./components/SiteFieldGate";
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
        <FounderSection />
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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <Prism />
          <span className="font-display text-lg font-semibold tracking-tight lowercase">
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
          <a href="#fundador" className="rgb-split transition hover:text-text">
            FUNDADOR
          </a>
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[12px] tracking-[0.15em] transition hover:border-white/40"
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
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div>
          <p className="rise font-mono text-[12px] tracking-[0.3em] text-muted">
            CHROMA TECH · AGENTES DE IA & AUTOMAÇÃO
          </p>
          <h1
            className="kinetic mt-6"
            style={{ fontSize: "clamp(2.4rem, 8vw, 7rem)" }}
          >
            <span className="rise block" style={{ animationDelay: "0.05s" }}>
              Agentes de IA e automações
            </span>
            <span
              className="rise block spectrum-text"
              style={{ animationDelay: "0.15s" }}
            >
              que trabalham por você.
            </span>
          </h1>
          <div className="mt-10 flex max-w-2xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p
              className="rise max-w-md text-lg leading-relaxed text-muted"
              style={{ animationDelay: "0.25s" }}
            >
              Agentes, chatbots e integrações sob medida, direto com quem
              constrói.
            </p>
            <a
              href="#servicos"
              className="rise group inline-flex items-center gap-3 self-start font-mono text-[13px] tracking-[0.15em]"
              style={{ animationDelay: "0.35s" }}
            >
              <span className="rgb-split">VER OS SERVIÇOS</span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition group-hover:translate-y-1 group-hover:border-white/50">
                ↓
              </span>
            </a>
          </div>

          {/* diferenciais honestos (não são métricas de resultado inventadas) */}
          <div
            className="rise mt-14 grid max-w-3xl grid-cols-1 gap-8 border-t border-white/8 pt-8 sm:grid-cols-3"
            style={{ animationDelay: "0.45s" }}
          >
            {stats.map(([big, label]) => (
              <div key={big}>
                <div className="font-display spectrum-text text-4xl font-bold sm:text-5xl">
                  {big}
                </div>
                <div className="mt-1 text-sm leading-snug text-muted">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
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
    "INTEGRAÇÕES",
    "CHATBOTS",
    "RPA",
  ];
  return (
    <div className="border-y border-white/5 py-6">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="kinetic px-8 text-3xl text-white/80 sm:text-4xl">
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
    <div className="mx-auto mb-14 max-w-7xl px-6">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-muted">{index}</span>
        <hr className="spectrum-rule flex-1" />
        <span className="font-mono text-[12px] tracking-[0.25em] text-muted">
          {kicker}
        </span>
      </div>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2
          className="kinetic max-w-2xl"
          style={{ fontSize: "clamp(2rem, 5vw, 3.6rem)" }}
        >
          {title}
        </h2>
        <p className="max-w-sm text-muted">{desc}</p>
      </div>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="py-28">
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
      <div className="px-6">
        <CircularGallery />
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="processo" className="py-28">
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

function FounderSection() {
  const tags = ["LLMs", "Multi-Agente", "Python", "Cloud", "RPA"];
  return (
    <section id="fundador" className="border-t border-white/5 py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-[auto_1fr]">
        {/* avatar: substitua por foto real em /public/rogerio.png */}
        <div
          className="mx-auto grid h-40 w-40 place-items-center rounded-full p-[3px]"
          style={{
            background: "linear-gradient(135deg,#ff3b6b,#ffb03b,#a83bff)",
          }}
        >
          <div className="grid h-full w-full place-items-center rounded-full bg-surface">
            <span className="font-display text-4xl font-bold spectrum-text">
              RL
            </span>
          </div>
        </div>
        <div>
          <p className="font-mono text-[12px] tracking-[0.25em] text-muted">
            QUEM ESTÁ POR TRÁS
          </p>
          <h2
            className="kinetic mt-4"
            style={{ fontSize: "clamp(1.8rem, 4.5vw, 3rem)" }}
          >
            Rogério Lacerda
          </h2>
          <p className="mt-1 font-mono text-sm tracking-[0.1em] text-muted">
            CEO &amp; FUNDADOR · CIENTISTA DA COMPUTAÇÃO
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Você fala direto com quem constrói — sem SDR, sem intermediários.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/12 px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contato" className="border-t border-white/5 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-mono text-[12px] tracking-[0.25em] text-muted">
          VAMOS CONVERSAR
        </p>
        <h2
          className="kinetic mt-6 max-w-4xl"
          style={{ fontSize: "clamp(1.9rem, 5vw, 3.6rem)" }}
        >
          Tem um processo repetitivo que{" "}
          <span className="spectrum-text">dá pra automatizar?</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Mensagem no WhatsApp, o Rogério responde pessoalmente. Sem
          compromisso, NDA se precisar.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-text px-7 py-3 font-mono text-[13px] font-semibold tracking-[0.1em] text-base transition hover:opacity-90"
          >
            MANDAR MENSAGEM →
          </a>
          <a
            href="#servicos"
            className="rgb-split font-mono text-[13px] tracking-[0.1em] text-muted transition hover:text-text"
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
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Prism />
              <span className="font-display text-lg font-semibold lowercase">
                chroma
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Agentes de IA, automações e integrações sob medida.
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[11px] tracking-[0.2em] text-muted">
              SERVIÇOS
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#servicos" className="transition hover:text-text">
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
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-text"
                >
                  WhatsApp →
                </a>
              </li>
              <li>
                <a href="#fundador" className="transition hover:text-text">
                  Rogério Lacerda
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr className="spectrum-rule mt-14" />
        <div className="mt-6 flex flex-col gap-2 font-mono text-[11px] tracking-[0.15em] text-muted sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} CHROMA TECH</span>
          <span>AGENTES DE IA · AUTOMAÇÃO · INTEGRAÇÕES</span>
        </div>
      </div>
    </footer>
  );
}
