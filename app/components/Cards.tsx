import type { Service, Step } from "./content";

/**
 * Casca de vidro comum aos cards: grafite profundo tingido pela cor da vez,
 * facho de refração, reflexo diagonal, grão de filme e o brilho que varre.
 * Nada de cor chapada — cor é acento, luz atrás do vidro.
 */
function CardShell({
  color,
  delay = "0s",
  children,
}: {
  color: string;
  delay?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="grain relative flex h-full w-full flex-col overflow-hidden rounded-[14px] p-5 select-none sm:p-6"
      style={{
        background: `
          radial-gradient(120% 90% at 78% 12%, ${rgba(color, 0.55)} 0%, ${rgba(color, 0.14)} 34%, rgba(10,10,15,0.92) 70%),
          linear-gradient(160deg, #16161d 0%, #0a0a0f 100%)`,
        boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.06), inset 0 -120px 120px -60px ${rgba(color, 0.3)}`,
      }}
    >
      {/* facho de luz / refração */}
      <div
        className="pointer-events-none absolute -top-1/3 right-[-10%] h-[140%] w-[70%] rotate-12"
        style={{
          background: `radial-gradient(closest-side, ${rgba(color, 0.4)}, transparent 70%)`,
          filter: "blur(6px)",
        }}
      />
      {/* reflexo de vidro diagonal */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0.12) 0%, transparent 22%, transparent 78%, rgba(255,255,255,0.04) 100%)",
        }}
      />
      {/* brilho que varre a carta */}
      <div className="sheen" style={{ animationDelay: delay }} />
      <div className="relative z-[2] flex h-full flex-col">{children}</div>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-5">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-white/70"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function ServiceCard({
  service,
  delay = "0s",
}: {
  service: Service;
  delay?: string;
}) {
  const { index, icon, title, desc, tags, color } = service;
  return (
    <CardShell color={color} delay={delay}>
      <div className="flex items-start justify-between">
        <div
          className="grid h-12 w-12 place-items-center rounded-[8px] text-2xl"
          style={{
            background: rgba(color, 0.16),
            boxShadow: `0 0 20px ${rgba(color, 0.25)}`,
          }}
        >
          {icon}
        </div>
        <span className="font-mono text-[11px] tracking-[0.1em] text-white/35">
          // {index}
        </span>
      </div>
      <h3 className="font-display mt-6 text-[1.35rem] leading-tight font-semibold text-white">
        {title}
      </h3>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-white/70">{desc}</p>
      <Tags tags={tags} />
      <div className="mt-5 h-[2px] w-10 rounded" style={{ background: color }} />
    </CardShell>
  );
}

export function StepCard({ step, delay = "0s" }: { step: Step; delay?: string }) {
  const { index, title, desc, color } = step;
  return (
    <CardShell color={color} delay={delay}>
      <div
        className="kinetic leading-none"
        style={{ fontSize: "clamp(3rem, 7vw, 5rem)", color: rgba(color, 0.85) }}
      >
        {index}
      </div>
      <div className="mt-5 h-px w-8" style={{ background: rgba(color, 0.6) }} />
      <h3 className="font-display mt-5 text-[1.3rem] font-semibold tracking-[0.02em] text-white uppercase">
        {title}
      </h3>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-white/70">{desc}</p>
    </CardShell>
  );
}

function rgba(color: string, alpha: number) {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
