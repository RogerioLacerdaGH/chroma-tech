/**
 * Sistema de ícones de linha, no mesmo idioma visual do prisma do header:
 * traço fino, sem preenchimento, cor vinda do espectro de cada item.
 */
type IconProps = { color?: string; className?: string };

const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 };

function Agent({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <circle cx="12" cy="12" r="3" {...base} />
      <circle cx="4" cy="5" r="1.6" {...base} />
      <circle cx="20" cy="5" r="1.6" {...base} />
      <circle cx="12" cy="20.5" r="1.6" {...base} />
      <path
        d="M9.6 10.2 5.2 6.2M14.4 10.2 18.8 6.2M12 15v3.7"
        {...base}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chat({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path
        d="M4 5.5h16v10.2H9.2L5 19.2v-3.5H4z"
        {...base}
        strokeLinejoin="round"
      />
      <path
        d="M8 10.4l2.3 2.3L16.2 7.4"
        {...base}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Browser({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2" {...base} />
      <path d="M3 8.5h18" {...base} />
      <circle cx="6.2" cy="6.2" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="8.2" cy="6.2" r="0.55" fill="currentColor" stroke="none" />
      <path
        d="M6.5 12h6M6.5 15h9M6.5 18h4"
        {...base}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chart({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path d="M3.5 20.5h17" {...base} strokeLinecap="round" />
      <rect x="5.2" y="13" width="3.1" height="7.2" rx="0.7" {...base} />
      <rect x="10.5" y="8" width="3.1" height="12.2" rx="0.7" {...base} />
      <rect x="15.8" y="4.2" width="3.1" height="16" rx="0.7" {...base} />
    </svg>
  );
}

function Search({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <circle cx="10.3" cy="10.3" r="6" {...base} />
      <path d="M14.8 14.8 20.5 20.5" {...base} strokeLinecap="round" />
    </svg>
  );
}

function Layers({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path d="M12 3.3 20.5 8 12 12.7 3.5 8 12 3.3z" {...base} strokeLinejoin="round" />
      <path d="M3.5 13.2 12 17.8l8.5-4.6" {...base} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 17.6 12 22.2l8.5-4.6" {...base} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Rocket({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path
        d="M12 2.2c3 2 4.6 5.6 4.6 9.1 0 2-.6 3.9-1.6 5.3L12 19.3l-3-2.7c-1-1.4-1.6-3.3-1.6-5.3 0-3.5 1.6-7.1 4.6-9.1z"
        {...base}
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.3" r="1.6" {...base} />
      <path
        d="M9 16.4 6.6 18.8M15 16.4l2.4 2.4M10 19.3l-1 2.5M14 19.3l1 2.5"
        {...base}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Loop({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path d="M20 8a8 8 0 1 0 1.4 6.6" {...base} strokeLinecap="round" />
      <path d="M21.6 3.8v5h-5" {...base} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Pin({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path
        d="M12 21.2c4.2-4.7 6.3-8.1 6.3-10.6a6.3 6.3 0 1 0-12.6 0c0 2.5 2.1 5.9 6.3 10.6z"
        {...base}
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.4" r="2.4" {...base} />
    </svg>
  );
}

/**
 * Mandacaru — o cacto do sertão de Pernambuco. Traço mais grosso que o resto
 * do sistema (2.2 contra 1.5) porque aqui a linha É o corpo da planta: com
 * o traço fino padrão ele viraria um graveto.
 */
function Cactus({ color = "currentColor", className }: IconProps) {
  const trunk = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      {/* coluna central */}
      <path d="M12 22V6.2" {...trunk} />
      {/* braços em alturas diferentes — simétrico demais não parece planta */}
      <path d="M12 16H9.3Q7.9 16 7.9 14.6V11.2" {...trunk} />
      <path d="M12 12.9h2.7q1.4 0 1.4-1.4V8.3" {...trunk} />
    </svg>
  );
}

const ICONS = {
  agent: Agent,
  chat: Chat,
  browser: Browser,
  chart: Chart,
  search: Search,
  layers: Layers,
  rocket: Rocket,
  loop: Loop,
  pin: Pin,
  cactus: Cactus,
} as const;

export type IconId = keyof typeof ICONS;

export function Icon({
  id,
  color,
  className = "h-6 w-6",
}: {
  id: string;
  color?: string;
  className?: string;
}) {
  const C = ICONS[id as IconId] ?? Agent;
  return <C color={color} className={className} />;
}
