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

export const WHATSAPP_PATH =
  "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23c-1.48 0-2.93-.39-4.19-1.15l-.3-.17l-3.12.82l.83-3.04l-.2-.32a8.2 8.2 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31c-.22.25-.87.86-.87 2.07c0 1.22.89 2.39 1 2.56c.14.17 1.76 2.67 4.25 3.73c.59.27 1.05.42 1.41.53c.59.19 1.13.16 1.56.1c.48-.07 1.46-.6 1.67-1.18s.21-1.07.15-1.18c-.07-.1-.23-.16-.48-.27c-.25-.14-1.47-.74-1.69-.82c-.23-.08-.37-.12-.56.12c-.16.25-.64.81-.78.97c-.15.17-.29.19-.53.07c-.26-.13-1.06-.39-2-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.12-.24-.01-.39.11-.5c.11-.11.27-.29.37-.44c.13-.14.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.11-.56-1.35-.77-1.84c-.2-.48-.4-.42-.56-.43c-.14 0-.3-.01-.47-.01";

/* glifo do WhatsApp (Material Design Icons, Apache 2.0): o único preenchido,
   porque precisa ser reconhecido de relance */
function WhatsApp({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path fill="currentColor" d={WHATSAPP_PATH} />
    </svg>
  );
}

function Box({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path d="M12 3 20 7.2v9.6L12 21l-8-4.2V7.2L12 3z" {...base} strokeLinejoin="round" />
      <path d="M4 7.2l8 4.2 8-4.2M12 11.4V21M8 5.1l8 4.2" {...base} strokeLinejoin="round" />
    </svg>
  );
}

function Receipt({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path
        d="M5.5 3h13v18l-2.2-1.6-2.1 1.6-2.2-1.6L9.8 21l-2.1-1.6L5.5 21V3z"
        {...base}
        strokeLinejoin="round"
      />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" {...base} strokeLinecap="round" />
    </svg>
  );
}

function Pix({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <path d="M12 2.8 21.2 12 12 21.2 2.8 12 12 2.8z" {...base} strokeLinejoin="round" />
      <path
        d="M6 8.8h1.6c.8 0 1.5.3 2 .9L12 12l2.4-2.3c.5-.6 1.2-.9 2-.9H18M6 15.2h1.6c.8 0 1.5-.3 2-.9L12 12l2.4 2.3c.5.6 1.2.9 2 .9H18"
        {...base}
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Calendar({ color = "currentColor", className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" {...base} />
      <path d="M3.5 9.8h17M8 3v4M16 3v4" {...base} strokeLinecap="round" />
      <path d="M8.8 15l2.2 2.1 4.2-4.2" {...base} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  whatsapp: WhatsApp,
  box: Box,
  receipt: Receipt,
  pix: Pix,
  calendar: Calendar,
  agent: Agent,
  chat: Chat,
  browser: Browser,
  chart: Chart,
  search: Search,
  layers: Layers,
  rocket: Rocket,
  loop: Loop,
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
