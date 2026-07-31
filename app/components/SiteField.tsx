"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* Poeira de luz atrás do site inteiro: a mesma história da Intro (prisma ->
   espectro) contínua por trás de todas as seções — a câmera "viaja" e a
   névoa varre as 5 cores do espectro na mesma ordem do gradiente da marca
   conforme você rola, uma cor por seção. Cor é acento raro, nunca bloco. */

const SPEC = ["#ff3b6b", "#ffb03b", "#3bffa8", "#3b9eff", "#a83bff"];
const WHITE = new THREE.Color("#f5f5f0");

// uma parada de espectro por seção real da página — a transição de cor
// acompanha o scroll de verdade, não uma fração arbitrária da altura
const CHAPTER_IDS = ["top", "servicos", "processo", "contato"];

const starVert = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uTime;
  uniform float uScroll;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    float angle = uTime * 0.015 + uScroll * 0.12;
    mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
    pos.xy = rot * pos.xy;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (110.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const starFrag = /* glsl */ `
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float opacity = 1.0 - smoothstep(0.0, 0.5, dist);
    gl_FragColor = vec4(vColor, opacity);
  }
`;

const hazeVert = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(pos.x * 0.02 + uTime) * cos(pos.y * 0.02 + uTime) * 1.2;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const hazeFrag = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float n = sin(vUv.x * 5.0 + uTime * 0.25) * cos(vUv.y * 5.0 - uTime * 0.2);
    vec3 col = mix(uColorA, uColorB, n * 0.5 + 0.5);
    col = mix(col, uColorC, sin(vUv.x * 2.5 - uTime * 0.12) * 0.5 + 0.5);
    float falloff = clamp(1.0 - length(vUv - 0.5) * 2.0, 0.0, 1.0);
    gl_FragColor = vec4(col, 0.1 * falloff * falloff);
  }
`;

function buildStarGeometry(count: number) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const radius = 14 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
    positions[i * 3 + 2] = radius * Math.cos(phi) - 10;

    const color =
      Math.random() < 0.88
        ? WHITE.clone().offsetHSL(0, 0, (Math.random() - 0.5) * 0.15)
        : new THREE.Color(SPEC[(Math.random() * SPEC.length) | 0]).lerp(
            WHITE,
            0.45,
          );
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    sizes[i] = 0.55 + Math.random() * 0.55;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

// posição (0..N-1) na travessia do espectro, a partir do topo real de cada
// seção — 0 no Hero, N-1 (última cor) a partir do Contato em diante
function chapterProgress(breakpoints: number[]) {
  const last = breakpoints.length - 1;
  if (last < 1) return 0;
  const y = window.scrollY;
  let idx = 0;
  for (let i = 0; i < last; i++) {
    if (y >= breakpoints[i]) idx = i;
  }
  idx = Math.min(idx, last - 1);
  const segStart = breakpoints[idx];
  const segEnd = breakpoints[idx + 1];
  const span = segEnd - segStart || 1;
  const t = Math.min(Math.max((y - segStart) / span, 0), 1);
  return idx + t;
}

function specColorAt(p: number) {
  const last = SPEC.length - 1;
  const clamped = Math.min(Math.max(p, 0), last);
  const lo = Math.floor(clamped);
  const hi = Math.min(lo + 1, last);
  const t = clamped - lo;
  return new THREE.Color(SPEC[lo]).lerp(new THREE.Color(SPEC[hi]), t);
}

function useChapterBreakpoints() {
  const breakpoints = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => {
      breakpoints.current = CHAPTER_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return breakpoints;
}

function Stars({
  count,
  breakpoints,
}: {
  count: number;
  breakpoints: React.RefObject<number[]>;
}) {
  const geo = useMemo(() => buildStarGeometry(count), [count]);
  const material = useRef<THREE.ShaderMaterial>(null);

  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(({ clock }) => {
    const mat = material.current;
    if (!mat) return;
    mat.uniforms.uTime.value = clock.elapsedTime;
    const target = chapterProgress(breakpoints.current);
    mat.uniforms.uScroll.value +=
      (target - mat.uniforms.uScroll.value) * 0.04;
  });

  return (
    <points geometry={geo}>
      <shaderMaterial
        ref={material}
        uniforms={{ uTime: { value: 0 }, uScroll: { value: 0 } }}
        vertexShader={starVert}
        fragmentShader={starFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Haze({ breakpoints }: { breakpoints: React.RefObject<number[]> }) {
  const material = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }) => {
    const mat = material.current;
    if (!mat) return;
    mat.uniforms.uTime.value = clock.elapsedTime;
    const p = chapterProgress(breakpoints.current);
    const a = specColorAt(p);
    const b = specColorAt(p + 1);
    const c = specColorAt(p - 1);
    mat.uniforms.uColorA.value.lerp(a, 0.03);
    mat.uniforms.uColorB.value.lerp(b, 0.03);
    mat.uniforms.uColorC.value.lerp(c, 0.03);
  });

  return (
    <mesh position={[6, 3, -26]} rotation={[0, 0, 0.15]}>
      <planeGeometry args={[70, 42, 32, 32]} />
      <shaderMaterial
        ref={material}
        uniforms={{
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(SPEC[0]) },
          uColorB: { value: new THREE.Color(SPEC[1]) },
          uColorC: { value: new THREE.Color(SPEC[4]) },
        }}
        vertexShader={hazeVert}
        fragmentShader={hazeFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function Rig({
  pointer,
  breakpoints,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  breakpoints: React.RefObject<number[]>;
}) {
  useFrame(({ camera, clock }) => {
    const t = clock.elapsedTime;
    const p = chapterProgress(breakpoints.current);
    const driftX = Math.sin(t * 0.07) * 0.8;
    const driftY = Math.cos(t * 0.1) * 0.4;
    const targetX = driftX + pointer.current.x * 1.1;
    const targetY = driftY - pointer.current.y * 0.6 - p * 0.3;
    const targetZ = 8 + p * 1.6;
    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (targetY - camera.position.y) * 0.035;
    camera.position.z += (targetZ - camera.position.z) * 0.035;
    camera.lookAt(0, 0, -10);
  });
  return null;
}

export function SiteField() {
  const pointer = useRef({ x: 0, y: 0 });
  const breakpoints = useChapterBreakpoints();
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  /* Celular: menos poeira, menos pixels e sem antialias. O campo cobre a
     tela inteira e desenha todo frame — no desktop passa despercebido, no
     telefone é ele quem esquenta o aparelho e engasga a rolagem. A tela
     também é pequena demais pra alguém contar estrelas. */
  const isPhone = typeof window !== "undefined" && window.innerWidth < 640;
  const hasPointer =
    typeof window !== "undefined" &&
    window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    if (reduceMotion || !hasPointer) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, hasPointer]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Canvas
        gl={{ alpha: true, antialias: !isPhone, powerPreference: "low-power" }}
        dpr={isPhone ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 200 }}
        frameloop={reduceMotion ? "never" : "always"}
      >
        <Haze breakpoints={breakpoints} />
        <Stars count={isPhone ? 260 : 550} breakpoints={breakpoints} />
        {!reduceMotion && <Rig pointer={pointer} breakpoints={breakpoints} />}
      </Canvas>
    </div>
  );
}
