import { STEPS } from "./content";
import { Icon } from "./Icons";
import { rgba } from "./Cards";

/**
 * Processo como diagrama conectado, não cartões de texto: cada etapa é um
 * nó com ícone + palavra, ligado ao próximo por um trilho no gradiente do
 * espectro — a mesma linguagem visual do resto do site.
 */
export function ProcessFlow() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-6">
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-0">
        {STEPS.map((step, i) => {
          const prev = STEPS[i - 1];
          return (
            <div
              key={step.id}
              className="rise relative flex flex-col items-center text-center sm:px-4"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {prev && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-9 right-1/2 hidden h-px w-full sm:block"
                  style={{
                    background: `linear-gradient(90deg, ${rgba(prev.color, 0.5)}, ${rgba(step.color, 0.5)})`,
                  }}
                />
              )}
              <div
                className="relative z-[1] grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full sm:h-[72px] sm:w-[72px]"
                style={{
                  background: `radial-gradient(circle at 30% 25%, ${rgba(step.color, 0.35)}, rgba(10,10,15,0.92) 70%)`,
                  boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.1), 0 0 30px ${rgba(step.color, 0.22)}`,
                }}
              >
                <Icon
                  id={step.icon}
                  color={step.color}
                  className="h-6 w-6 sm:h-7 sm:w-7"
                />
              </div>
              <span className="mt-3 font-mono text-[10px] tracking-[0.2em] text-muted sm:mt-4 sm:text-[11px]">
                {step.index}
              </span>
              <h3 className="font-display mt-1 text-[1rem] font-semibold text-white sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[170px] text-[13px] leading-snug text-muted sm:text-sm">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
