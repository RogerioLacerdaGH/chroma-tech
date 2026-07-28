import { EvoIcon } from "./EvoIcons";

/* Macaco embaixo, robô em cima: a luz do espectro sobe a coluna e acende
   cada estágio na sua cor; no robô ela fica (brilho permanente) — ele é
   o destino, não só mais um frame do loop. */
const STAGES = [
  { id: "ape", color: "var(--spec-1)" },
  { id: "hominid", color: "var(--spec-2)" },
  { id: "primitive", color: "var(--spec-3)" },
  { id: "human", color: "var(--spec-4)" },
  { id: "robot", color: "var(--spec-5)" },
];

export function Evolution() {
  return (
    <div
      className="evo-row"
      role="img"
      aria-label="Evolução de primata a robô — representando agentes de inteligência artificial autônomos."
    >
      <div className="evo-track" aria-hidden>
        <div className="evo-comet" />
      </div>
      {STAGES.map((stage, i) => (
        <div
          key={stage.id}
          className="evo-figure"
          style={{ "--delay": `${i * 1.05}s` } as React.CSSProperties}
        >
          <div className="evo-base">
            <EvoIcon id={stage.id} />
          </div>
          <div
            className={`evo-glow ${i === STAGES.length - 1 ? "evo-glow-final" : ""}`}
            style={{ color: stage.color }}
          >
            <EvoIcon id={stage.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
