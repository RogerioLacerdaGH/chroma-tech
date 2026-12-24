"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

/**
 * Pedidos de vários apps caindo na mesma tela. A cada volta um app acende, o
 * pedido entra no topo da lista e os anteriores avançam de etapa: a pessoa vê
 * a cozinha andando sem ninguém copiar pedido de um tablet para outro.
 */

// os nomes vão em texto, não em logo: são marcas de terceiros
const APPS = [
  { name: "iFood", bg: "#ea1d2c", ink: "#ffffff" },
  { name: "99Food", bg: "#ffd400", ink: "#0a0a0f" },
  { name: "WhatsApp", bg: "#25d366", ink: "#0a0a0f" },
] as const;

// a ordem repete a dos apps: pedido n vem do app n % 3
const ORDERS = [
  { item: "X-burger e batata", price: "R$ 38" },
  { item: "Açaí 500 ml", price: "R$ 22" },
  { item: "Pizza calabresa", price: "R$ 54" },
  { item: "Marmita de frango", price: "R$ 26" },
  { item: "Combo de sushi", price: "R$ 67" },
  { item: "2 coxinhas e suco", price: "R$ 19" },
];

const STAGES = ["Chegou agora", "Na cozinha", "Saiu pra entrega"];
const EVERY_MS = 2400;
// começa com a lista cheia; os números dos pedidos seguem daqui
const FIRST = 2;

export function DeliveryHub() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(FIRST);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting)
        timer = setInterval(() => setN((v) => v + 1), EVERY_MS);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  const current = n % APPS.length;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Demonstração: pedidos do iFood, do 99Food e do WhatsApp caem na mesma tela, com estoque e nota fiscal atualizados."
      className="flex w-full flex-col sm:flex-row"
    >
      <div aria-hidden className="flex gap-2 sm:w-[9.5rem] sm:shrink-0 sm:flex-col sm:gap-0">
        {APPS.map((app, i) => (
          // cada app ocupa um terço exato: é de lá que o fio dele sai
          <div key={app.name} className="flex flex-1 items-center">
            <div
              className="font-display w-full rounded-xl px-1 py-3.5 text-center text-[clamp(0.85rem,4.2vw,1.1rem)] font-bold transition-transform duration-300 sm:py-5 sm:text-[1.3rem]"
              style={{
                background: app.bg,
                color: app.ink,
                transform: current === i ? "scale(1.06)" : "none",
              }}
            >
              {app.name}
            </div>
          </div>
        ))}
      </div>

      <Lines current={current} />

      <div aria-hidden className="min-w-0 flex-1 rounded-2xl bg-white p-4 text-[#1c1c22] sm:p-5">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-xl font-bold">Pedidos</span>
          <span className="text-sm text-[#6b6b75]">Hoje: {n + 38}</span>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {STAGES.map((stage, pos) => {
            const id = n - pos;
            const app = APPS[id % APPS.length];
            const order = ORDERS[id % ORDERS.length];
            return (
              <div
                key={id}
                className={`flex items-stretch overflow-hidden rounded-lg bg-[#f3f2ef] ${pos === 0 ? "msg-in" : ""}`}
              >
                <span className="w-2 shrink-0" style={{ background: app.bg }} />
                <span className="min-w-0 flex-1 px-3 py-2.5 leading-tight">
                  <span className="block truncate font-semibold">{order.item}</span>
                  <span className="mt-1 block text-[0.82rem] text-[#6b6b75]">
                    {app.name}, {stage.toLowerCase()}
                  </span>
                </span>
                <span className="self-center pr-3 font-semibold whitespace-nowrap">
                  {order.price}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-black/10 pt-3.5 text-[0.88rem] font-medium">
          <span className="flex items-center gap-1.5">
            <Icon id="box" color="#1a8f4c" className="h-5 w-5" />
            Estoque baixado
          </span>
          <span className="flex items-center gap-1.5">
            <Icon id="receipt" color="#1a8f4c" className="h-5 w-5" />
            Nota emitida
          </span>
        </div>
      </div>
    </div>
  );
}

/* três fios que viram um: em pé no celular, deitado no desktop */
function Lines({ current }: { current: number }) {
  const at = [16.7, 50, 83.3];
  const draw = (d: (p: number) => string) =>
    // o fio aceso vem por último, por cima dos outros
    [0, 1, 2]
      .sort((a, b) => Number(a === current) - Number(b === current))
      .map((i) => (
        <path
          key={i}
          d={d(at[i])}
          fill="none"
          stroke={i === current ? "#ffffff" : "#0a0a0f"}
          strokeOpacity={i === current ? 1 : 0.35}
          strokeWidth={i === current ? 4 : 2}
          vectorEffect="non-scaling-stroke"
        />
      ));
  return (
    <>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="h-9 w-full sm:hidden">
        {draw((x) => `M${x} 0C${x} 60 50 40 50 100`)}
      </svg>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden w-16 shrink-0 sm:block">
        {draw((y) => `M0 ${y}C60 ${y} 40 50 100 50`)}
      </svg>
    </>
  );
}
