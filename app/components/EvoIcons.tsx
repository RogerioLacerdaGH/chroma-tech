/**
 * Silhuetas em linha: macaco -> hominídeo -> humano primitivo -> humano
 * moderno -> robô. Mesmo idioma de traço fino do resto do sistema de
 * ícones (Icons.tsx), viewBox comum pra alinhar no mesmo eixo vertical.
 */
type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Ape({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <circle cx="30" cy="16" r="6" {...base} />
      <path d="M28 22c-3 7-6 13-8 18" {...base} />
      <path d="M23 26c-6 8-9 18-8 28" {...base} />
      <path d="M20 40c1 6 0 12-2 18" {...base} />
      <path d="M20 40c3 6 4 12 3 18" {...base} />
    </svg>
  );
}

function Hominid({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <circle cx="26" cy="12" r="6" {...base} />
      <path d="M26 18c-2 10-4 20-5 26" {...base} />
      <path d="M21 24c-5 6-6 14-4 22" {...base} />
      <path d="M21 44c-3 6-4 12-3 16M21 44c3 6 4 12 3 16" {...base} />
    </svg>
  );
}

function Primitive({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <circle cx="24" cy="10" r="6" {...base} />
      <path d="M24 16 23 44" {...base} />
      <path d="M22 22 15 30" {...base} />
      <path d="M10 6 20 50" {...base} />
      <path d="M26 22 30 38" {...base} />
      <path d="M23 44 18 60M23 44 28 60" {...base} />
    </svg>
  );
}

function Human({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <circle cx="24" cy="9" r="6" {...base} />
      <path d="M24 15 24 42" {...base} />
      <path d="M24 20 16 40M24 20 32 40" {...base} />
      <path d="M24 42 18 60M24 42 30 60" {...base} />
    </svg>
  );
}

function Robot({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <path d="M24 8V2" {...base} />
      <circle cx="24" cy="2" r="1.6" fill="currentColor" stroke="none" />
      <rect x="16" y="8" width="16" height="13" rx="3" {...base} />
      <circle cx="20" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="28" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
      <rect x="15" y="22" width="18" height="20" rx="2" {...base} />
      <path d="M15 26H7" {...base} />
      <circle cx="7" cy="26" r="2" {...base} />
      <path d="M7 26 6 42" {...base} />
      <path d="M33 26h8" {...base} />
      <circle cx="41" cy="26" r="2" {...base} />
      <path d="M41 26 42 42" {...base} />
      <rect x="17" y="42" width="5" height="18" rx="1" {...base} />
      <rect x="26" y="42" width="5" height="18" rx="1" {...base} />
    </svg>
  );
}

const EVO_ICONS = {
  ape: Ape,
  hominid: Hominid,
  primitive: Primitive,
  human: Human,
  robot: Robot,
} as const;

export type EvoIconId = keyof typeof EVO_ICONS;

export function EvoIcon({ id, className }: { id: string; className?: string }) {
  const C = EVO_ICONS[id as EvoIconId] ?? Human;
  return <C className={className} />;
}
