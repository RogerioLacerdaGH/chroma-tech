"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { asset, DEMO_PHOTO } from "./content";

/**
 * A venda inteira, sem ninguém digitando: o cliente chama no WhatsApp, o robô
 * consulta o estoque, cobra, emite a nota e marca a entrega. Cada sistema
 * acende no instante em que o robô fala com ele.
 *
 * O desenho é a metáfora da marca: a conversa entra no prisma (a IA) e sai
 * como um leque de cores, uma por sistema.
 */

// momento em que cada sistema é acionado (`on`) e responde (`done`)
const SYSTEMS = [
  { id: "box", name: "Estoque", result: "3 no 42", color: "#ff3b6b", on: 2, done: 3 },
  { id: "pix", name: "Pagamento", result: "Pago", color: "#ffb03b", on: 5, done: 6 },
  { id: "receipt", name: "Nota fiscal", result: "Emitida", color: "#3b9eff", on: 7, done: 8 },
  { id: "calendar", name: "Agenda", result: "Sexta, 14h", color: "#ad46ff", on: 9, done: 10 },
] as const;

// duração de cada passo, em ms; no último a conversa fica pronta na tela
const STEPS_MS = [500, 1200, 1300, 1700, 1100, 1300, 1700, 1200, 1700, 1200, 5000];
const LAST = STEPS_MS.length - 1;
const TYPING: readonly number[] = SYSTEMS.map((s) => s.on);

export function WhatsAppDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  // roda só à vista e só depois da intro; com movimento reduzido mostra
  // direto a conversa completa
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let current = 0;

    const tick = () => {
      if (document.documentElement.hasAttribute("data-intro")) {
        timer = setTimeout(tick, 200);
        return;
      }
      setStep(current);
      timer = setTimeout(() => {
        current = current === LAST ? 0 : current + 1;
        tick();
      }, STEPS_MS[current]);
    };

    const io = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) return;
      if (reduce) setStep(LAST);
      else tick();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Demonstração: um cliente pede um tênis no WhatsApp e o robô consulta o estoque, recebe o Pix, emite a nota fiscal e agenda a entrega sozinho."
      className="mx-auto flex w-full max-w-[26rem] flex-col sm:max-w-[36rem] sm:flex-row"
    >
      <Phone step={step} />
      <Wires step={step} />
      <div className="flex sm:w-[10rem] sm:flex-col">
        {SYSTEMS.map((s) => (
          <System key={s.id} system={s} step={step} />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- celular ---------------------------- */

// cores do WhatsApp no tema claro, o que a maioria reconhece de relance
const WA = {
  green: "#25d366",
  wall: "#efeae2",
  mine: "#d9fdd3",
  ink: "#111b21",
  meta: "#596872",
  tick: "#53bdeb",
};

function Phone({ step }: { step: number }) {
  const typing = TYPING.includes(step);
  return (
    <div
      aria-hidden
      className="flex h-[17.5rem] flex-col overflow-hidden rounded-[1.4rem] sm:h-[40rem] sm:min-w-0 sm:flex-1 sm:rounded-[2.4rem] sm:border-[7px] sm:border-[#26262d]"
      style={{ background: WA.wall, color: WA.ink }}
    >
      <div className="flex items-center gap-2.5 bg-white px-3.5 py-2 sm:pt-3.5 sm:pb-2.5">
        <span
          className="grid h-9 w-9 place-items-center rounded-full text-white"
          style={{ background: WA.green }}
        >
          <Icon id="whatsapp" className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[0.98rem] font-semibold">Sua empresa</span>
          <span
            className="block text-[0.78rem]"
            style={{ color: typing ? "#1a8f4c" : WA.meta }}
          >
            {typing ? "digitando..." : "online"}
          </span>
        </span>
      </div>

      {/* encostado embaixo, como no app: mensagem nova empurra as antigas */}
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden px-3 py-2.5 text-[0.92rem] leading-snug">
        {step >= 1 && (
          <Bubble mine time="23:47">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(DEMO_PHOTO)}
              alt=""
              width={760}
              height={628}
              className="-mx-1.5 -mt-0.5 mb-1.5 block h-[7.5rem] w-[calc(100%+0.75rem)] max-w-none rounded-md bg-white object-contain sm:h-[7.4rem]"
            />
            oii, tem esse no 42?
          </Bubble>
        )}
        {step >= 3 && (
          <Bubble time="23:47">
            Oi, Ana! Tenho sim, restam 3 pares 😊 Sai por R$ 189. Quer que eu
            separe um?
          </Bubble>
        )}
        {step >= 4 && (
          <Bubble mine time="23:48">
            quero!!
          </Bubble>
        )}
        {step >= 6 && (
          <Attachment icon="pix" title="Pix R$ 189" note="Recebido" time="23:49" />
        )}
        {step >= 8 && (
          <Attachment icon="receipt" title="Nota fiscal.pdf" note="1 página" time="23:49" />
        )}
        {step >= 10 && (
          <Bubble time="23:49">
            Prontinho, Ana! Chega sexta, às 14h. Qualquer coisa me chama aqui
          </Bubble>
        )}
        {typing && (
          <div className="msg-in flex gap-1 self-start rounded-lg rounded-tl-none bg-white px-3.5 py-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="typing-dot h-1.5 w-1.5 rounded-full"
                style={{ background: WA.meta, animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* campo de digitar: vazio, porque ninguém está digitando */}
      <div className="hidden items-center gap-2 px-2.5 pb-3 sm:flex">
        <span
          className="flex-1 rounded-full bg-white px-4 py-2.5 text-[0.9rem]"
          style={{ color: WA.meta }}
        >
          Mensagem
        </span>
        <span
          className="grid h-10 w-10 place-items-center rounded-full"
          style={{ background: WA.green }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" />
            <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/* horário no canto e, nas mensagens do cliente, os dois tiques azuis */
function Meta({ time, ticks = false }: { time: string; ticks?: boolean }) {
  return (
    <span
      className="float-right mt-1.5 ml-2 flex items-center gap-1 text-[0.68rem] leading-none"
      style={{ color: WA.meta }}
    >
      {time}
      {ticks && (
        <svg viewBox="0 0 18 11" className="h-[0.65rem] w-4" fill="none" stroke={WA.tick} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 6l3.2 3.4L11 1.4M7.6 8.4l1 1L16.4 1.4" />
        </svg>
      )}
    </span>
  );
}

function Bubble({
  mine = false,
  time,
  children,
}: {
  mine?: boolean;
  time: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`msg-in max-w-[86%] shrink-0 rounded-lg px-2.5 py-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
        mine
          ? "origin-bottom-right self-end rounded-tr-none"
          : "origin-bottom-left self-start rounded-tl-none"
      }`}
      style={{ background: mine ? WA.mine : "#fff" }}
    >
      {children}
      <Meta time={time} ticks={mine} />
    </div>
  );
}

function Attachment({
  icon,
  title,
  note,
  time,
}: {
  icon: string;
  title: string;
  note: string;
  time: string;
}) {
  return (
    <div className="msg-in w-[82%] shrink-0 origin-bottom-left self-start rounded-lg rounded-tl-none bg-white p-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
      <div className="flex items-center gap-2.5 rounded-md bg-[#f0f2f5] p-2">
        <Icon id={icon} color="#1a8f4c" className="h-6 w-6 shrink-0" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block font-semibold whitespace-nowrap">{title}</span>
          <span className="block text-[0.8em]" style={{ color: WA.meta }}>
            {note}
          </span>
        </span>
        <span className="self-end">
          <Meta time={time} />
        </span>
      </div>
    </div>
  );
}

/* ------------------------- prisma + fios ------------------------- */

// centro de cada sistema ao longo do lado que os fios tocam (0..100)
const SLOT = [12.5, 37.5, 62.5, 87.5];

function Wires({ step }: { step: number }) {
  const busy = TYPING.includes(step);
  return (
    <div aria-hidden className="relative h-[5.2rem] shrink-0 sm:h-auto sm:w-[7.5rem]">
      {/* deitado (celular): entra por cima, abre pra baixo */}
      <Fan
        className="sm:hidden"
        entry="M50 0V45"
        curve={(p) => `M50 45C50 80 ${p} 60 ${p} 100`}
        step={step}
      />
      {/* em pé (sm+): entra pela esquerda, abre pra direita */}
      <Fan
        className="hidden sm:block"
        entry="M0 50H40"
        curve={(p) => `M40 50C75 50 65 ${p} 100 ${p}`}
        step={step}
      />
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-1/2 sm:left-[40%]">
        <svg
          viewBox="0 0 60 54"
          className="h-[3.1rem] w-[3.4rem] transition-[filter] duration-300 sm:h-[3.6rem] sm:w-[4rem]"
          style={{
            filter: busy ? "drop-shadow(0 0 7px rgba(255,255,255,0.45))" : "none",
          }}
        >
          <path
            d="M30 4 56 50H4z"
            fill="#0a0a0f"
            stroke="#f5f5f0"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <text
            x="30"
            y="43"
            textAnchor="middle"
            fill="#f5f5f0"
            fontSize="18"
            fontWeight="700"
            fontFamily="var(--font-display), sans-serif"
          >
            IA
          </text>
        </svg>
      </div>
    </div>
  );
}

function Fan({
  className,
  entry,
  curve,
  step,
}: {
  className: string;
  entry: string;
  curve: (slot: number) => string;
  step: number;
}) {
  const line = {
    fill: "none",
    vectorEffect: "non-scaling-stroke" as const,
    strokeLinecap: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <path d={entry} stroke="#f5f5f0" strokeWidth="2" {...line} />
      {SYSTEMS.map((s, i) => {
        const d = curve(SLOT[i]);
        return (
          <g key={s.id}>
            <path
              d={d}
              stroke={s.color}
              strokeWidth="2"
              opacity={step >= s.on ? 1 : 0.3}
              style={{ transition: "opacity 0.3s" }}
              {...line}
            />
            {step === s.on && (
              <path
                d={d}
                className="wire-flow"
                pathLength={100}
                stroke="#fff"
                strokeWidth="3"
                {...line}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------------------- sistemas --------------------------- */

function System({
  system: { id, name, result, color, on, done },
  step,
}: {
  system: (typeof SYSTEMS)[number];
  step: number;
}) {
  const lit = step >= on;
  const ok = step >= done;
  return (
    // o respiro é padding (não gap) pra o centro bater com SLOT
    <div aria-hidden className="min-w-0 flex-1 px-0.5 sm:flex sm:items-center sm:px-0">
      <div
        className="flex h-full w-full flex-col items-center gap-1.5 rounded-xl border px-0.5 py-2.5 text-center transition-colors duration-300 sm:h-auto sm:flex-row sm:gap-3 sm:px-3.5 sm:py-3.5 sm:text-left"
        style={{
          background: lit ? color : "var(--surface)",
          borderColor: lit ? color : "rgba(255,255,255,0.1)",
          color: lit ? "var(--base)" : "var(--text)",
        }}
      >
        <span
          className={`shrink-0 ${lit ? "" : "text-muted"}`}
        >
          <Icon id={id} className="h-6 w-6 sm:h-7 sm:w-7" />
        </span>
        <span>
          <span className="block text-[clamp(0.6rem,3.1vw,0.8rem)] leading-none font-semibold whitespace-nowrap sm:text-[0.95rem]">
            {name}
          </span>
          <span className="mt-1.5 block text-[clamp(0.58rem,3vw,0.76rem)] leading-none font-medium whitespace-nowrap sm:text-[0.82rem]">
            {ok ? result : lit ? "consultando" : "\u00a0"}
          </span>
        </span>
      </div>
    </div>
  );
}
