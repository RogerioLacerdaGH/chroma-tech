"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "./content";
import { ServiceCard } from "./Cards";

/**
 * Galeria circular 3D (anel de cartas em rotateY + translateZ).
 * Gira sozinha devagar; arrastar na horizontal assume a rotação, com inércia
 * ao soltar. Cartas de costas ficam mais apagadas conforme o ângulo relativo
 * à câmera.
 *
 * A cena inteira é derivada da largura da carta, que por sua vez sai da
 * largura da tela — num celular o anel encolhe junto e a composição fica
 * idêntica à do desktop, só que em escala menor.
 *
 * A rotação NÃO passa por estado do React: um setState por frame re-renderiza
 * as 8 cartas (cada uma com vários gradientes) 60x por segundo, o que trava
 * a rolagem no celular. O rAF escreve direto no style do anel.
 */

// Com só 4 serviços o anel ficaria vazio — repetimos a lista pra fechar o círculo.
const RING = [...SERVICES, ...SERVICES];

// graus de rotação por pixel arrastado
const DRAG_SENSITIVITY = 0.35;
// atrito da inércia por frame (0..1; maior = desliza mais longe)
const FRICTION = 0.95;

// proporções originais da cena, todas relativas à largura da carta
const CARD_RATIO = 380 / 280; // altura da carta
const RADIUS_RATIO = 1.5; // raio do anel
const PERSPECTIVE_RATIO = 2000 / 280; // distância da câmera
const BOX_RATIO = 560 / 380; // altura da caixa / altura da carta

const CARD_MAX = 280;
const CARD_MIN = 170;
/* fração da largura da tela que a carta pode ocupar. A perspectiva ainda
   amplia a carta da frente em ~1.27x, então 0.58 vira ~0.74 na tela — sobra
   margem para as vizinhas aparecerem nas beiradas. */
const CARD_VW = 0.58;

const cardWidthFor = (w: number) =>
  Math.round(Math.min(CARD_MAX, Math.max(CARD_MIN, w * CARD_VW)));

type Drag = {
  startX: number;
  startRotation: number;
  lastX: number;
  lastT: number;
};

export function CircularGallery({
  autoRotateSpeed = 0.02,
}: {
  /** Velocidade da rotação automática quando ninguém arrasta (graus/frame). */
  autoRotateSpeed?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rotationRef = useRef(0);
  const dragRef = useRef<Drag | null>(null);
  const velocityRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  // CARD_MAX no primeiro render (igual no servidor e no cliente); o tamanho
  // real entra no effect, antes da galeria aparecer na tela
  const [cardW, setCardW] = useState(CARD_MAX);

  const cardH = Math.round(cardW * CARD_RATIO);
  const radius = Math.round(cardW * RADIUS_RATIO);
  const anglePerItem = 360 / RING.length;
  // escala da tipografia da carta (ver CardShell): proporcional à largura,
  // com piso pra não virar letra ilegível em tela estreita
  const cardBase = Math.max(12.5, (cardW / CARD_MAX) * 16).toFixed(2);

  // acompanha a largura disponível (rotação de tela, redimensionamento)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setCardW(cardWidthFor(el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // rotação automática + inércia do arrasto quando o ponteiro está solto.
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
        ringRef.current.style.transform = `rotateY(${rotation}deg)`;
      const total = rotation % 360;
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const relative = (i * anglePerItem + total + 360) % 360;
        const normalized = relative > 180 ? 360 - relative : relative;
        card.style.opacity = String(Math.max(0.3, 1 - normalized / 180));
      });
    };

    let frame = 0;
    const tick = () => {
      if (!dragRef.current) {
        velocityRef.current *= FRICTION;
        if (Math.abs(velocityRef.current) < 0.01) velocityRef.current = 0;
        rotationRef.current +=
          (reduceMotion ? 0 : autoRotateSpeed) + velocityRef.current;
      }
      apply();
      frame = requestAnimationFrame(tick);
    };

    apply();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !frame) frame = requestAnimationFrame(tick);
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
  }, [autoRotateSpeed, anglePerItem]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startRotation: rotationRef.current,
      lastX: e.clientX,
      lastT: performance.now(),
    };
    velocityRef.current = 0;
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    rotationRef.current =
      drag.startRotation + (e.clientX - drag.startX) * DRAG_SENSITIVITY;

    // velocidade em graus/frame (~16.7ms) pra soltar com inércia
    const now = performance.now();
    const dt = now - drag.lastT;
    if (dt > 0) {
      velocityRef.current =
        ((e.clientX - drag.lastX) * DRAG_SENSITIVITY * 16.7) / dt;
    }
    drag.lastX = e.clientX;
    drag.lastT = now;
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  return (
    <div ref={wrapRef} className="w-full">
      <div
        role="region"
        aria-label="Galeria circular de serviços"
        className={`relative mx-auto flex w-full max-w-5xl touch-pan-y items-center justify-center overflow-hidden select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          height: Math.round(cardH * BOX_RATIO),
          perspective: `${Math.round(cardW * PERSPECTIVE_RATIO)}px`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          ref={ringRef}
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {RING.map((service, i) => (
            <div
              key={`${service.id}-${i}`}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              role="group"
              aria-label={service.title}
              className="absolute top-1/2 left-1/2"
              style={
                {
                  width: cardW,
                  height: cardH,
                  marginTop: -cardH / 2,
                  marginLeft: -cardW / 2,
                  transform: `rotateY(${i * anglePerItem}deg) translateZ(${radius}px)`,
                  "--card-base": `${cardBase}px`,
                } as React.CSSProperties
              }
            >
              <ServiceCard service={service} delay={`${i * 0.7}s`} />
            </div>
          ))}
        </div>
      </div>
      {/* no toque não existe cursor de "grab": a dica é o único sinal de que
          o anel é arrastável */}
      <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] text-muted sm:hidden">
        ← ARRASTE PARA GIRAR →
      </p>
    </div>
  );
}
