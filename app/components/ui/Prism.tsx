"use client";

import { useEffect, useRef } from "react";
import { Renderer, Triangle, Program, Mesh } from "ogl";

/**
 * Prisma de vidro com dispersão: um raio branco entra pela face esquerda,
 * abre dentro do vidro e sai pela direita como o espectro da marca.
 *
 * Tudo é geometria analítica (distância a segmentos e ângulos), sem textura
 * nem raymarching: cada pixel é calculado na resolução real da tela, então
 * a imagem é nítida do celular ao 4K e o custo por pixel é baixo.
 *
 * O prisma é um sólido 3D de verdade (6 vértices girados e projetados na
 * CPU); o shader só desenha arestas, faces e luz a partir dos pontos 2D.
 */
type PrismProps = {
  /** dispara no primeiro frame desenhado — âncora pra timeline de fora (Intro) */
  onFirstFrame?: () => void;
};

type V2 = [number, number];

// tempo virtual do visual-check (?vt=SEGUNDOS): congela a timeline nesse
// instante; window.__vt(t) salta pra outro — screenshots saem exatos mesmo
// com render lento (headless/software). Sem ?vt, produção ignora.
let vt: number | null = null;
if (typeof window !== "undefined") {
  const q = new URLSearchParams(window.location.search).get("vt");
  if (q !== null) {
    vt = parseFloat(q) || 0;
    (window as unknown as { __vt: (t: number) => void }).__vt = (t) => {
      vt = t;
    };
  }
}

// teto de pixels do canvas (~4K): acima disso o dpr cai, a nitidez não
const MAX_PIXELS = 3840 * 2160;
const MAX_DPR = 3;

// linha do tempo, em segundos: [início, fim]
const T = {
  edges: [0.0, 0.9],
  spin: [0.0, 2.2],
  beam: [0.25, 0.8],
  inside: [0.8, 1.0],
  fan: [0.95, 1.9],
} as const;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const span = (t: number, [a, b]: readonly [number, number]) =>
  clamp01((t - a) / (b - a));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const mix2 = (a: V2, b: V2, k: number): V2 => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
];
const rad = (deg: number) => (deg * Math.PI) / 180;

const vertex = /* glsl */ `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform vec2  uCenter;  // centro do prisma, em pixels do canvas
  uniform float uScale;   // pixels por unidade
  uniform float uTime;
  uniform vec2  uF0, uF1, uF2;  // triângulo da frente (ápice, esq, dir)
  uniform vec2  uB0, uB1, uB2;  // triângulo de trás
  uniform vec2  uM0, uM1, uM2;  // seção do meio, onde a luz caminha
  uniform vec2  uIn;            // ponto de entrada
  uniform vec2  uInDir;         // direção do raio branco
  uniform vec2  uOut0, uOut1;   // saída do vermelho e do violeta
  uniform vec2  uApex;          // vértice virtual do leque
  uniform vec2  uAng;           // ângulos do leque (vermelho, violeta)
  uniform float uEdges, uBeam, uInside, uFan, uHit;

  float cross2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }

  float segD(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
  }

  // distância com sinal ao triângulo (negativa dentro)
  float triD(vec2 p, vec2 a, vec2 b, vec2 c) {
    float o = sign(cross2(b - a, c - a));
    float s = min(min(o * cross2(b - a, p - a), o * cross2(c - b, p - b)),
                  o * cross2(a - c, p - c));
    float d = min(min(segD(p, a, b), segD(p, b, c)), segD(p, c, a));
    return s > 0.0 ? -d : d;
  }

  // espectro da marca em luz linear (as cinco cores do globals.css)
  vec3 spectrum(float x) {
    vec3 c1 = vec3(1.000, 0.044, 0.147);
    vec3 c2 = vec3(1.000, 0.434, 0.044);
    vec3 c3 = vec3(0.044, 1.000, 0.392);
    vec3 c4 = vec3(0.044, 0.342, 1.000);
    vec3 c5 = vec3(0.392, 0.044, 1.000);
    x = clamp(x, 0.0, 1.0) * 4.0;
    vec3 c = mix(c1, c2, smoothstep(0.0, 1.0, x));
    c = mix(c, c3, smoothstep(1.0, 2.0, x));
    c = mix(c, c4, smoothstep(2.0, 3.0, x));
    return mix(c, c5, smoothstep(3.0, 4.0, x));
  }

  // aresta: fio nítido (>= ~1px em qualquer tela) + brilho curto
  float edge(vec2 p, vec2 a, vec2 b, float w, float px) {
    float d = segD(p, a, b);
    return smoothstep(w + px, max(w - px, 0.0), d) + 0.16 * exp(-d * 26.0);
  }

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  void main() {
    vec2 p = (gl_FragCoord.xy - uCenter) / uScale;
    float px = 1.0 / uScale;
    vec3 col = vec3(0.0);

    float dF = triD(p, uF0, uF1, uF2);
    float dB = triD(p, uB0, uB1, uB2);
    float dM = triD(p, uM0, uM1, uM2);
    float inF = smoothstep(px, -px, dF);
    float inB = smoothstep(px, -px, dB);
    float inM = smoothstep(px, -px, dM);
    vec3 cool = vec3(0.62, 0.74, 1.0);

    // ---------- raio branco que chega ----------
    vec2 rel = p - uIn;
    float along = dot(rel, uInDir);           // < 0 antes de bater
    float across = abs(cross2(uInDir, rel));
    float head = mix(-7.0, 0.0, uBeam);
    float on = step(0.0001, uBeam);
    // distância ao raio com ponta redonda: o brilho acaba suave, sem corte
    float dRay = length(vec2(max(along - head, 0.0), across));
    float bw = max(0.011, 0.9 * px);
    float beam = 2.6 * smoothstep(bw + px, bw - px, dRay) * (1.0 - inM)
               + 0.50 * exp(-dRay * 32.0) * mix(1.0, 0.4, inM)
               + 0.026 * exp(-dRay * 6.0);
    col += vec3(1.0, 0.985, 0.96) * beam * on;

    // ---------- luz dentro do vidro: branca que já começa a abrir ----------
    vec2 a = uOut0 - uIn, b = uOut1 - uIn;
    float ka = atan(a.y, a.x), kb = atan(b.y, b.x);
    float ki = (ka - atan(rel.y, rel.x)) / (ka - kb);
    float reach = length(rel) / length(a);
    float soft = 0.10 + px / max(length(rel) * (ka - kb), 1e-4);
    float cone = smoothstep(-soft, soft, ki) * smoothstep(1.0 + soft, 1.0 - soft, ki);
    vec3 inner = mix(vec3(1.0), spectrum(ki) * 1.5, smoothstep(0.05, 1.0, reach));
    col += inner * cone * inM * smoothstep(uInside + 0.02, uInside - 0.12, reach)
         * mix(1.6, 0.95, clamp(reach, 0.0, 1.0)) * step(0.0001, uInside);

    // ---------- leque que sai ----------
    vec2 q = p - uApex;
    float r = length(q);
    float open = uAng.x - uAng.y;
    float ang = uAng.x - atan(q.y, q.x);
    float k = ang / open;
    vec2 n = normalize(vec2(uM2.y - uM0.y, uM0.x - uM2.x));
    n *= sign(dot(n, uM2 - uM1));
    float past = dot(p - uM0, n);             // quanto já saiu da face direita
    float sideD = max(-ang, ang - open) * r;  // distância para fora do leque
    float blur = max(1.2 * px, 0.010 + 0.022 * max(past, 0.0));
    float body = smoothstep(blur, -blur, sideD);
    // fios de luz quase imperceptíveis, correndo devagar
    float silk = 0.90 + 0.10 * sin(k * 46.0 + 1.3 * sin(uTime * 0.7))
                             * sin(k * 19.0 - uTime * 0.9);
    float front = smoothstep(uFan, uFan - 0.9, past) * smoothstep(-px, px, past)
                * step(0.0, q.x);
    float fall = 1.0 / (1.0 + 0.16 * max(past, 0.0));
    vec3 hue = spectrum(k);
    col += hue * body * silk * front * fall * 1.55;
    // halo: nasce aos poucos depois da face, senão a face vira uma linha de corte
    col += hue * 0.11 * exp(-max(sideD, 0.0) * 7.0) * front * fall
         * smoothstep(0.0, 1.4, past);
    // miolo mais quente logo na saída
    col += vec3(1.0) * body * front * 0.16 * exp(-past * 2.5);

    // ---------- vidro ----------
    float glow = uEdges;
    // corpo: reflexo que cresce perto da borda, mais forte no alto
    float rimF = exp(dF * 9.0) * inF;
    float rimB = exp(dB * 12.0) * inB;
    float up = smoothstep(-0.6, 1.1, p.y);
    col += cool * glow * (inF * 0.012 + rimF * mix(0.05, 0.13, up) + rimB * 0.035);
    // o vidro devolve um pouco do espectro perto da saída
    float bounce = exp(-segD(p, uOut0, uOut1) * 3.2) * max(inF, inB);
    vec2 face = uOut1 - uOut0;
    float kf = dot(p - uOut0, face) / dot(face, face);
    vec3 tint = mix(vec3(1.0, 0.12, 0.22), vec3(0.40, 0.10, 1.0), smoothstep(-1.5, 2.5, kf));
    col += tint * bounce * min(uFan, 1.0) * 0.16;
    col += cool * exp(-length(rel) * 4.0) * max(inF, inB) * uInside * 0.10;
    // brilho largo que desliza na face enquanto o prisma gira
    float sweep = dot(p, normalize(vec2(1.0, 0.45))) - mix(-1.3, 1.5, uEdges);
    col += cool * inF * 0.10 * exp(-sweep * sweep * 14.0);

    float w = max(0.0045, 0.55 * px);
    // arestas de trás, vistas através do vidro
    float eb = edge(p, uB0, uB1, w, px) + edge(p, uB1, uB2, w, px) + edge(p, uB2, uB0, w, px);
    // arestas de profundidade
    float ed = edge(p, uF0, uB0, w, px) + edge(p, uF1, uB1, w, px) + edge(p, uF2, uB2, w, px);
    // arestas da frente
    float ef = edge(p, uF0, uF1, w * 1.5, px) + edge(p, uF1, uF2, w * 1.5, px)
             + edge(p, uF2, uF0, w * 1.5, px);
    float shade = mix(0.45, 1.0, up);
    col += cool * glow * shade * (eb * 0.16 + ed * 0.34);
    col += mix(cool, vec3(1.0), 0.55) * glow * shade * ef * 0.62;

    // ---------- impacto ----------
    float hd = length(rel);
    float flare = 0.030 / (hd * hd * 24.0 + 0.030);
    col += vec3(1.0, 0.98, 0.95) * uHit * (flare * 1.3 + 0.07 * exp(-hd * 2.6));

    // luz -> tela: curva suave nos claros + gama; o dither de 1/255 só
    // impede faixas nos degradês (não aparece como grão)
    col = pow(1.0 - exp(-col * 1.25), vec3(1.0 / 2.2));
    col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** gira e projeta os vértices do prisma; z > 0 é na direção de quem olha */
const project = (x: number, y: number, z: number, yaw: number, pitch: number): V2 => {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
  const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
  const f = 7 / (7 - z2);
  return [x1 * f, y1 * f];
};

/** onde se cruzam as retas (p, ang) e (q, ang2) */
const meet = (p: V2, a: number, q: V2, b: number): V2 => {
  const d1: V2 = [Math.cos(a), Math.sin(a)];
  const d2: V2 = [Math.cos(b), Math.sin(b)];
  const den = d1[0] * d2[1] - d1[1] * d2[0];
  const s = ((q[0] - p[0]) * d2[1] - (q[1] - p[1]) * d2[0]) / den;
  return [p[0] + d1[0] * s, p[1] + d1[1] * s];
};

const TRI: V2[] = [
  [0, 1],
  [-0.866, -0.5],
  [0.866, -0.5],
];
const DEPTH = 0.3;

const Prism = ({ onFirstFrame }: PrismProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ dpr: 1, alpha: false, antialias: false });
    const gl = renderer.gl;
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    Object.assign(gl.canvas.style, {
      position: "absolute",
      inset: "0",
      display: "block",
    });
    container.appendChild(gl.canvas);

    const v2 = () => ({ value: [0, 0] as V2 });
    const f1 = () => ({ value: 0 });
    const u = {
      uCenter: v2(), uScale: { value: 1 }, uTime: f1(),
      uF0: v2(), uF1: v2(), uF2: v2(),
      uB0: v2(), uB1: v2(), uB2: v2(),
      uM0: v2(), uM1: v2(), uM2: v2(),
      uIn: v2(), uInDir: v2(), uOut0: v2(), uOut1: v2(),
      uApex: v2(), uAng: v2(),
      uEdges: f1(), uBeam: f1(), uInside: f1(), uFan: f1(), uHit: f1(),
    };
    const mesh = new Mesh(gl, {
      geometry: new Triangle(gl),
      program: new Program(gl, { vertex, fragment, uniforms: u }),
    });

    // 0 = tela larga, 1 = retrato: o leque abre mais e o raio entra mais
    // inclinado, pra cena caber (e encher) a tela em pé
    let tall = 0;
    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.dpr = Math.min(
        window.devicePixelRatio || 1,
        MAX_DPR,
        Math.sqrt(MAX_PIXELS / (w * h)),
      );
      renderer.setSize(w, h);
      const W = gl.drawingBufferWidth;
      const H = gl.drawingBufferHeight;
      tall = clamp01((1.25 - W / H) / 0.6);
      const s = Math.min(H * 0.34, W * (0.33 + 0.04 * tall));
      u.uScale.value = s;
      // o triângulo vai de -0.5 a 1: desce 0.25 pra centralizar pelo olho,
      // e o conjunto sobe um pouco por causa do nome no rodapé
      u.uCenter.value = [W * (0.5 - 0.06 * tall), H * 0.585 - s * 0.25];
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const update = (t: number) => {
      const yaw = 0.42 + 0.95 * (1 - easeOut(span(t, T.spin))) + 0.03 * Math.sin(t * 0.8);
      const pitch = 0.13;
      const at = (z: number) => TRI.map(([x, y]) => project(x, y, z, yaw, pitch));
      [u.uF0.value, u.uF1.value, u.uF2.value] = at(DEPTH);
      [u.uB0.value, u.uB1.value, u.uB2.value] = at(-DEPTH);
      const [top, left, right] = at(0);
      [u.uM0.value, u.uM1.value, u.uM2.value] = [top, left, right];

      const inAng = rad(14 + 14 * tall);
      const red = rad(-5 + 1 * tall);
      const violet = rad(-23 - 17 * tall);
      const out0 = mix2(top, right, 0.45);
      const out1 = mix2(top, right, 0.59);
      u.uIn.value = mix2(top, left, 0.56);
      u.uInDir.value = [Math.cos(inAng), Math.sin(inAng)];
      u.uOut0.value = out0;
      u.uOut1.value = out1;
      u.uApex.value = meet(out0, red, out1, violet);
      u.uAng.value = [red, violet];

      const since = t - T.beam[1];
      u.uTime.value = t;
      u.uEdges.value = easeOut(span(t, T.edges));
      u.uBeam.value = span(t, T.beam);
      u.uInside.value = span(t, T.inside) * 1.15;
      u.uFan.value = Math.pow(span(t, T.fan), 1.6) * 9;
      // pico no impacto, depois um ponto de luz estável
      u.uHit.value = since < 0 ? 0 : 0.35 + 0.65 * Math.exp(-since * 4.5);
    };

    let raf = 0;
    let t0: number | null = null;
    const render = (now: number) => {
      // o relógio nasce no primeiro frame: compilar o shader não come a abertura
      t0 ??= now;
      const first = t0 === now;
      update(vt ?? (now - t0) / 1000);
      renderer.render({ scene: mesh });
      if (first) onFirstFrame?.();
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [onFirstFrame]);

  return <div className="relative h-full w-full" ref={containerRef} />;
};

export default Prism;
