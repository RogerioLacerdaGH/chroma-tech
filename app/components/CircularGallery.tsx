"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES, whatsappUrl } from "./content";
import { ServiceCard } from "./Cards";
import { Icon } from "./Icons";

/**
 * Galeria circular 3D (anel de cartas em rotateY + translateZ).
 * Para de frente em cada carta — dá tempo de entender a cena — e então passa
 * para a próxima. Arrastar na horizontal assume a rotação e, ao soltar, o anel
 * encaixa na carta mais próxima do embalo. A lista ao lado mostra os
 * quatro serviços o tempo todo, vai direto a um deles e troca o botão.
 *
 * O anel é recuado pelo próprio raio, então a carta da frente fica em z = 0:
 * escala 1, sem ampliação, texto nítido.
 *
 * A cena inteira é derivada da largura da carta, que por sua vez sai da
 * largura da tela — num celular o anel encolhe junto e a composição fica
 * idêntica à do desktop, só que em escala menor.
 *
 * A rotação NÃO passa por estado do React: um setState por frame re-renderiza
 * as 8 cartas 60x por segundo, o que trava
 * a rolagem no celular. O rAF escreve direto no style do anel; o estado só
 * muda quando troca a carta da frente.
 */

// Com só 4 serviços o anel ficaria vazio — repetimos a lista pra fechar o círculo.
const RING = [...SERVICES, ...SERVICES];
const ANGLE = 360 / RING.length;

// graus de rotação por pixel arrastado
const DRAG_SENSITIVITY = 0.3;
// quanto do embalo (graus/ms) vira distância ao soltar
const THROW_MS = 160;
// tempo parado de frente em cada carta
const DWELL_MS = 3200;
// constante de tempo do encaixe: maior = mais lento
const EASE_MS = 190;

// proporções da cena, todas relativas à largura da carta
const CARD_RATIO = 1.32; // altura da carta
const RADIUS_RATIO = 1.5; // raio do anel
const PERSPECTIVE_RATIO = 5; // distância da câmera
const BOX_RATIO = 1.08; // altura da caixa / altura da carta

const CARD_MAX = 340;
const CARD_MIN = 200;
/* fração da largura da tela que a carta ocupa — sobra margem para as
   vizinhas aparecerem nas beiradas */
const CARD_VW = 0.8;

const cardWidthFor = (w: number) =>
  Math.round(Math.min(CARD_MAX, Math.max(CARD_MIN, w * CARD_VW)));

const mod = (n: number, m: number) => ((n % m) + m) % m;

type Drag = {
  startX: number;
  startRotation: number;
  lastX: number;
  lastT: number;
  velocity: number; // graus/ms
};

export function CircularGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const shadesRef = useRef<(HTMLDivElement | null)[]>([]);
  const rotationRef = useRef(0);
  const targetRef = useRef(0);
  const dwellRef = useRef(0); // ms parado na carta atual
  const dragRef = useRef<Drag | null>(null);
  const [dragging, setDragging] = useState(false);
  const [active, setActive] = useState(0);
  // CARD_MAX no primeiro render (igual no servidor e no cliente); o tamanho
  // real entra no effect, antes da galeria aparecer na tela
  const [cardW, setCardW] = useState(CARD_MAX);

  const cardH = Math.round(cardW * CARD_RATIO);
  const radius = Math.round(cardW * RADIUS_RATIO);
  // escala da tipografia da carta (ver CardShell): proporcional à largura
  const cardBase = ((cardW / CARD_MAX) * 17).toFixed(2);

  // acompanha a largura disponível (rotação de tela, redimensionamento)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setCardW(cardWidthFor(el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Só roda com a galeria à vista: fora dela o rAF é puro gasto de bateria.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const apply = () => {
      const rotation = rotationRef.current;
      if (ringRef.current)
        ringRef.current.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${rotation}deg)`;
      // longe da frente a carta escurece (sem ficar transparente: as de trás
      // apareceriam através dela)
      shadesRef.current.forEach((shade, i) => {
        if (!shade) return;
        const a = mod(i * ANGLE + rotation, 360);
        const off = Math.min(a, 360 - a);
        shade.style.opacity = String(Math.min(0.72, off / 190));
      });
      setActive(mod(Math.round(-rotation / ANGLE), SERVICES.length));
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!dragRef.current) {
        const gap = targetRef.current - rotationRef.current;
        if (Math.abs(gap) > 0.05) {
          rotationRef.current += reduceMotion
            ? gap
            : gap * (1 - Math.exp(-dt / EASE_MS));
          apply();
        } else if (!reduceMotion) {
          dwellRef.current += dt;
          if (dwellRef.current > DWELL_MS) {
            dwellRef.current = 0;
            targetRef.current -= ANGLE;
          }
        }
      } else apply();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    apply();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !frame) start();
        else if (!entry.isIntersecting && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: "100px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startRotation: rotationRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    rotationRef.current =
      drag.startRotation + (e.clientX - drag.startX) * DRAG_SENSITIVITY;
    const now = performance.now();
    const dt = now - drag.lastT;
    if (dt > 0)
      drag.velocity = ((e.clientX - drag.lastX) * DRAG_SENSITIVITY) / dt;
    drag.lastX = e.clientX;
    drag.lastT = now;
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    // o embalo passa no máximo uma carta: arrasto brusco não vira roleta
    const throwBy = Math.max(-ANGLE, Math.min(ANGLE, drag.velocity * THROW_MS));
    const landing = rotationRef.current + throwBy;
    targetRef.current = Math.round(landing / ANGLE) * ANGLE;
    dwellRef.current = 0;
    dragRef.current = null;
    setDragging(false);
  };

  // vai ao serviço pelo caminho mais curto (cada um aparece 2x no anel)
  const goTo = (i: number) => {
    const n = SERVICES.length;
    const front = Math.round(-targetRef.current / ANGLE);
    const ahead = mod(i - front, n);
    targetRef.current -= (ahead > n / 2 ? ahead - n : ahead) * ANGLE;
    // escolha da pessoa: segura mais tempo antes de voltar a girar
    dwellRef.current = -3 * DWELL_MS;
  };

  return (
    <div
      ref={wrapRef}
      className="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-[23rem_minmax(0,1fr)] lg:items-center lg:gap-6 lg:px-6"
    >
      <div
        ref={stageRef}
        role="region"
        aria-label="Galeria circular de serviços"
        className={`relative mx-auto flex w-full max-w-6xl touch-pan-y items-center justify-center overflow-hidden select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={
          {
            height: Math.round(cardH * BOX_RATIO),
            perspective: `${Math.round(cardW * PERSPECTIVE_RATIO)}px`,
            "--radius": `${radius}px`,
          } as React.CSSProperties
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={ringRef}
          className="relative h-full w-full"
          style={{
            transformStyle: "preserve-3d",
            transform: "translateZ(calc(var(--radius) * -1))",
          }}
        >
          {RING.map((service, i) => (
            <div
              key={`${service.id}-${i}`}
              role="group"
              aria-label={service.title}
              aria-hidden={i >= SERVICES.length}
              className="absolute top-1/2 left-1/2"
              style={
                {
                  width: cardW,
                  height: cardH,
                  marginTop: -cardH / 2,
                  marginLeft: -cardW / 2,
                  transform: `rotateY(${i * ANGLE}deg) translateZ(var(--radius))`,
                  transformStyle: "preserve-3d",
                  "--card-base": `${cardBase}px`,
                } as React.CSSProperties
              }
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <ServiceCard service={service} />
                <div
                  ref={(el) => {
                    shadesRef.current[i] = el;
                  }}
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-base"
                  style={{ opacity: i === 0 ? 0 : 0.6 }}
                />
              </div>
              {/* verso liso: nada de texto espelhado no fundo do anel */}
              <div
                className="absolute inset-0 rounded-2xl border border-white/5 bg-[#0e0e13] [backface-visibility:hidden]"
                style={{ transform: "rotateY(180deg)" }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* os quatro serviços sempre à vista, sem esperar o giro */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 px-5 sm:px-6 lg:order-first lg:mt-0 lg:grid-cols-1 lg:px-0">
        {SERVICES.map((s, i) => {
          const on = active === i;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => goTo(i)}
              className="min-h-14 cursor-pointer rounded-xl px-3.5 py-3 text-left transition-colors duration-300 lg:px-5 lg:py-4"
              style={{
                background: on ? s.color : "var(--surface)",
                color: on ? "var(--base)" : "#b4b4bd",
              }}
            >
              <span
                className="font-display block text-[1.02rem] leading-tight font-bold lg:text-[1.3rem]"
                style={{
                  color: on ? undefined : `color-mix(in srgb, ${s.color} 82%, white)`,
                }}
              >
                {s.title}
              </span>
              <span className="mt-1 hidden text-[1rem] leading-snug font-medium lg:block">
                {s.desc}
              </span>
            </button>
          );
        })}
        <a
          href={whatsappUrl(SERVICES[active].message)}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-full mt-1 flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-text px-6 font-semibold text-base transition hover:opacity-90 lg:mt-3"
        >
          <Icon id="whatsapp" className="h-5 w-5" />
          {SERVICES[active].cta}
        </a>
      </div>
    </div>
  );
}
