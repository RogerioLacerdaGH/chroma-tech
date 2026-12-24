import { STEPS, type Step } from "./content";
import { WHATSAPP_PATH } from "./Icons";

/**
 * Processo em quatro quadros, como uma tirinha: a mesma conversa nasce como
 * reclamação, vira rascunho, entra no ar e cresce. O desenho conta; o título
 * só dá nome. No celular os quadros empilham, cada um com o desenho ao lado.
 */
export function ProcessFlow() {
  return (
    <ol className="mx-auto grid max-w-7xl gap-3 px-5 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:grid-cols-4">
      {STEPS.map((step, i) => {
        const Scene = SCENES[step.id];
        return (
          <li
            key={step.id}
            className="rise relative flex items-center gap-4 rounded-2xl border border-white/10 bg-surface p-3 sm:flex-col sm:items-stretch sm:gap-0 sm:p-3.5"
            style={{
              animationDelay: `${i * 0.12}s`,
              // a seta de cada quadro passa por cima do quadro seguinte
              zIndex: STEPS.length - i,
            }}
          >
            <div
              className="w-[42%] shrink-0 overflow-hidden rounded-lg sm:w-full"
              style={{ background: step.color }}
            >
              <svg viewBox="0 0 200 150" className="block w-full" aria-hidden>
                <Scene />
              </svg>
            </div>
            <h3 className="font-display flex-1 text-[1.15rem] leading-tight font-semibold text-white sm:mt-3.5 sm:mb-1">
              <span className="mr-2" style={{ color: step.color }}>
                {i + 1}
              </span>
              {step.title}
            </h3>

            {/* seta pro próximo quadro: pra baixo no celular, pro lado no desktop */}
            {i < STEPS.length - 1 && (
              <span
                aria-hidden
                className="absolute -bottom-[1.35rem] left-[21%] z-[1] grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-[#26262d] text-text sm:hidden lg:top-[38%] lg:-right-[1.5rem] lg:bottom-auto lg:left-auto lg:grid"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4 rotate-90 lg:rotate-0">
                  <path
                    d="M3 8h9M8.5 4.2 12.3 8l-3.8 3.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// papel, tinta e verde WhatsApp por cima da cor de cada quadro
const INK = "#1c1c22";
const GREEN = "#25d366";
const FONT = "var(--font-body), sans-serif";

/* mensagens de cliente acumulando sem resposta */
function ProblemScene() {
  return (
    <g fontFamily={FONT}>
      {[
        [22, "alguém aí?"],
        [60, "oi??"],
        [98, "deixa pra lá"],
      ].map(([y, text], i) => {
        const w = [100, 58, 108][i];
        return (
          <g key={text}>
            <rect x="26" y={y} width={w} height="29" rx="8" fill="#fff" />
            <text x="37" y={Number(y) + 19.5} fontSize="14.5" fill={INK}>
              {text}
            </text>
          </g>
        );
      })}
      <circle cx="160" cy="40" r="20" fill={INK} />
      <text x="160" y="46" textAnchor="middle" fontSize="16.5" fontWeight="700" fill="#fff">
        99+
      </text>
    </g>
  );
}

/* a conversa em rascunho, a lápis */
function SketchScene() {
  const pencil = {
    fill: "none",
    stroke: INK,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <g>
      <path d="M61 18c20-2 48-2 67 0 3 34 3 80 0 115-20 2-46 2-67 0-3-34-3-80 0-115z" fill="#fff" />
      <path d="M61 18c20-2 48-2 67 0 3 34 3 80 0 115-20 2-46 2-67 0-3-34-3-80 0-115zM59 34c22-1 48-1 70 0" {...pencil} />
      <path d="M69 45c13-1 24-1 36 0 1 5 1 9 0 14-12 1-24 1-36 0-1-5-1-9 0-14zM84 69c12-1 24-1 36 0 1 5 1 9 0 14-12 1-24 1-36 0-1-5-1-9 0-14z" {...pencil} />
      <path d="M69 94c10-1 19-1 28 0" {...pencil} />
      <g transform="translate(98 95) rotate(-42)">
        <path d="M0 0 14-7H66V7H14z" fill="#3b9eff" />
        <path d="M14 0H66V7H14z" fill="#1f7fdc" />
        <path d="M0 0 14-7V7z" fill="#f3dcc0" />
        <path d="M0 0 5-2.5V2.5z" fill={INK} />
        <path d="M58-7h5v14h-5z" fill="#e9e6df" />
        <path d="M63-7h4a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-4z" fill="#ff3b6b" />
      </g>
    </g>
  );
}

/* o mesmo desenho, agora de verdade e respondendo */
function LiveScene() {
  return (
    <g>
      <rect x="58" y="13" width="74" height="124" rx="11" fill={INK} />
      <rect x="62" y="17" width="66" height="116" rx="7.5" fill="#efeae2" />
      <path d="M62 24.5A7.5 7.5 0 0 1 69.5 17h51a7.5 7.5 0 0 1 7.5 7.500V36H62z" fill="#fff" />
      <circle cx="72" cy="26.5" r="5" fill={GREEN} />
      <path d="M81 26.500h22" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <rect x="67" y="45" width="38" height="16" rx="4.5" fill="#fff" />
      <rect x="85" y="69" width="38" height="16" rx="4.5" fill="#d9fdd3" />
      <rect x="67" y="93" width="44" height="16" rx="4.5" fill="#fff" />
      <path d="M73 53h25M91 77h25M73 101h31" stroke={INK} strokeOpacity="0.55" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="146" cy="110" r="22" fill="#fff" />
      <circle cx="146" cy="110" r="18" fill={GREEN} />
      <path transform="translate(134 98)" d={WHATSAPP_PATH} fill="#fff" />
    </g>
  );
}

/* conversas atendidas subindo */
function GrowScene() {
  return (
    <g>
      {[30, 46, 64, 90].map((h, i) => (
        <rect key={h} x={36 + i * 34} y={126 - h} width="24" height={h} rx="3" fill={i === 3 ? INK : "#fff"} />
      ))}
      <path d="M26 126H174" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M36 80 78 62 110 45 146 21M131 20.500l15.5.5-2.5 15"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

const SCENES = {
  conversa: ProblemScene,
  desenho: SketchScene,
  "no-ar": LiveScene,
  melhora: GrowScene,
} satisfies Record<Step["id"], () => React.ReactNode>;
