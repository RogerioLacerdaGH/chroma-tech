"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "./content";
import { ServiceCard } from "./Cards";

/**
 * Galeria circular 3D (anel de cartas em rotateY + translateZ).
 * Gira sozinha devagar; clicar e arrastar na horizontal assume a rotação,
 * com inércia ao soltar. Cartas de costas ficam mais apagadas conforme
 * o ângulo relativo à câmera.
 */

// Com só 4 serviços o anel ficaria vazio — repetimos a lista pra fechar o círculo.
const RING = [...SERVICES, ...SERVICES];

// graus de rotação por pixel arrastado
const DRAG_SENSITIVITY = 0.35;
// atrito da inércia por frame (0..1; maior = desliza mais longe)
const FRICTION = 0.95;

type Drag = {
  startX: number;
  startRotation: number;
  lastX: number;
  lastT: number;
};

export function CircularGallery({
  radius = 420,
  autoRotateSpeed = 0.02,
}: {
  /** Distância das cartas até o centro do anel (px). */
  radius?: number;
  /** Velocidade da rotação automática quando ninguém arrasta (graus/frame). */
  autoRotateSpeed?: number;
}) {
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<Drag | null>(null);
  const velocityRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  // rotação automática + inércia do arrasto quando o ponteiro está solto
  useEffect(() => {
    const tick = () => {
      if (!dragRef.current) {
        velocityRef.current *= FRICTION;
        if (Math.abs(velocityRef.current) < 0.01) velocityRef.current = 0;
        setRotation((prev) => prev + autoRotateSpeed + velocityRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(tick);
    };
    animationFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
    };
  }, [autoRotateSpeed]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startRotation: rotation,
      lastX: e.clientX,
      lastT: performance.now(),
    };
    velocityRef.current = 0;
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    setRotation(drag.startRotation + (e.clientX - drag.startX) * DRAG_SENSITIVITY);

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

  const anglePerItem = 360 / RING.length;

  return (
    <div
      role="region"
      aria-label="Galeria circular de serviços"
      className={`relative mx-auto flex h-[560px] w-full max-w-5xl touch-pan-y items-center justify-center overflow-hidden select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ perspective: "2000px" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div
        className="relative h-full w-full"
        style={{
          transform: `rotateY(${rotation}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {RING.map((service, i) => {
          const itemAngle = i * anglePerItem;
          const totalRotation = rotation % 360;
          const relativeAngle = (itemAngle + totalRotation + 360) % 360;
          const normalizedAngle = Math.abs(
            relativeAngle > 180 ? 360 - relativeAngle : relativeAngle,
          );
          const opacity = Math.max(0.3, 1 - normalizedAngle / 180);

          return (
            <div
              key={`${service.id}-${i}`}
              role="group"
              aria-label={service.title}
              className="absolute top-1/2 left-1/2 -mt-[190px] -ml-[140px] h-[380px] w-[280px]"
              style={{
                transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                opacity,
                transition: "opacity 0.3s linear",
              }}
            >
              <ServiceCard service={service} delay={`${i * 0.7}s`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
