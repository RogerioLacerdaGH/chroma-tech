"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { MeshRefractionMaterial, useGLTF } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

/* Linha do tempo (segundos) — contada a partir do PRIMEIRO frame WebGL
   renderizado (start.current, setado pelo Intro via onReady). */
const T_BEAM_IN = 0.3; // feixe começa a chegar (0.5s até o impacto)
const T_IMPACT = 0.8; // feixe atinge o diamante (flash)
const T_SPEC_END = 1.8; // espectro totalmente aberto

const TILT = 0.28; // inclinação do diamante em X
const ROT_PERIOD = 7.5; // segundos por volta (2x mais rápido)
// giro determinístico a partir do relógio único — Diamond e Spectrum
// derivam o MESMO ângulo, então o leque acompanha a aresta sem estado extra
const rotY = (t: number) => (t * Math.PI * 2) / ROT_PERIOD;

/* Geometria do dflat.glb (brilliant cut, medida nos vértices): o girdle —
   o anel mais largo da pedra — tem raio 0.992 na altura y=0.437; a pedra
   vai de y=-0.428 (culet) a y=0.678 (mesa), centro visual em y≈0.125.
   Como o girdle é um CÍRCULO, o ponto mais à direita/esquerda independe do
   giro — feixe e espectro miram posições FIXAS derivadas daqui. */
const S = 1.5; // escala da pedra
const GIRDLE_R = 0.992;
const GIRDLE_Y = 0.437;
const CENTER_Y = 0.125; // offset que centra a pedra na origem

// altura (mundo) do girdle após centrar + escalar + inclinar
const BEAM_Y = (GIRDLE_Y - CENTER_Y) * S * Math.cos(TILT);
// face esquerda da pedra na altura do feixe; o feixe entra 0.2·S além dela —
// sobrepor é melhor que qualquer vão (o excesso fica oculto pelo depth da pedra)
const BEAM_TIP_X = -GIRDLE_R * S + 0.2 * S;
const BEAM_LEN = BEAM_TIP_X - -6;

type Start = { current: number };

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* Tempo virtual do visual-check: ?vt=SEGUNDOS congela a timeline nesse
   instante e window.__vt(t) salta para outro — screenshots saem exatas
   mesmo com render lento (headless/software). Sem ?vt, produção ignora. */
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

// segundos desde o início real da intro (0 enquanto não ancorado)
const elapsed = (start: Start) =>
  vt !== null
    ? vt
    : start.current === 0
      ? 0
      : (performance.now() - start.current) / 1000;

/* Avisa o Intro no primeiro frame desenhado — âncora de toda a timeline.
   Fica DENTRO do Suspense: só monta quando GLTF+HDR já carregaram. */
function Ready({ onReady }: { onReady: () => void }) {
  const sent = useRef(false);
  useFrame(() => {
    if (!sent.current) {
      sent.current = true;
      onReady();
    }
  });
  return null;
}

/* ---------------- Diamante ---------------- */
useGLTF.preload("/dflat.glb");

function Diamond({ start }: { start: Start }) {
  const { nodes } = useGLTF("/dflat.glb");
  const geo = (nodes.Diamond_1_0 as THREE.Mesh).geometry;
  const edges = useMemo(() => new THREE.EdgesGeometry(geo, 10), [geo]);
  // envMap local (equirect HDR) — MeshRefractionMaterial exige um
  const envMap = useLoader(RGBELoader, "/studio_small_03_1k.hdr", (l) =>
    (l as RGBELoader).setDataType(THREE.FloatType),
  );
  // clampa os picos do HDR (softbox de estúdio passa de 10): sem isso, uma
  // faceta alinhada com a luz vira um blob branco que o bloom espalha pela
  // tela inteira (fundo "lavado"). 2.0 preserva os glints acima do threshold.
  useMemo(() => {
    const data = envMap.image.data as Float32Array;
    for (let i = 0; i < data.length; i++) {
      if (data[i] > 2) data[i] = 2;
    }
    envMap.needsUpdate = true;
  }, [envMap]);
  const group = useRef<THREE.Group>(null);

  useFrame(() => {
    if (group.current) group.current.rotation.y = rotY(elapsed(start));
  });

  return (
    // inclina em X pra ver a mesa/coroa da pedra
    <group rotation={[TILT, 0, 0]}>
      <group ref={group} scale={S}>
        <group position={[0, -CENTER_Y, 0]}>
          <mesh geometry={geo}>
            <MeshRefractionMaterial
              envMap={envMap}
              bounces={3}
              ior={2.4}
              fresnel={1}
              aberrationStrength={0.03}
              color="#2e2e3d"
              fastChroma
            />
          </mesh>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color="#ffffff" toneMapped={false} />
          </lineSegments>
        </group>
      </group>
    </group>
  );
}

/* ---------------- Feixe de luz branca ---------------- */
// cor > 1 com toneMapped=false: sempre acima do threshold do bloom — o
// feixe nunca pode renderizar cinza
const BEAM_COLOR = new THREE.Color(3, 3, 3);

function Beam({ start }: { start: Start }) {
  const g = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const t = elapsed(start);
    const grow = ss(T_BEAM_IN, T_IMPACT, t);
    if (g.current) g.current.scale.x = grow;
    const m = mesh.current?.material as THREE.MeshBasicMaterial | undefined;
    // opacidade binária (a revelação é o scale.x); o feixe FICA após o
    // impacto — a luz continua entrando enquanto o espectro sai
    if (m) m.opacity = grow > 0.001 ? 1 : 0;
  });
  return (
    // âncora na borda ESQUERDA da tela, na ALTURA DO GIRDLE: com scale.x
    // crescendo, a ponta avança até entrar 0.2·S dentro da pedra
    <group ref={g} position={[-6, BEAM_Y, 0]} scale={[0, 1, 1]}>
      <mesh ref={mesh} position={[BEAM_LEN / 2, 0, 0]}>
        <boxGeometry args={[BEAM_LEN, 0.05, 0.05]} />
        <meshBasicMaterial
          color={BEAM_COLOR}
          transparent
          opacity={0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ---------------- Espectro: leque Pink Floyd com bordas aquareladas --------
   A COR vem da geometria (ângulo dentro do leque -> vermelho no topo, violeta
   embaixo, contínuo). O ruído NÃO escolhe cor — só ondula bordas, frente e
   intensidade, como aquarela. É isso que evita o "borrão" de cores aleatórias. */
const specVert = /* glsl */ `
  varying vec2 vPos; // posição local do plano (y pra cima, sem ambiguidade de UV)
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const specFrag = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uExit; // ponto de saída da luz — girdle direito do prisma
  varying vec2 vPos;

  // hash SEM sin(): estável em drivers ANGLE/D3D (Windows)
  float hash(vec2 p){
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    float a = hash(i), b = hash(i+vec2(1.0,0.0));
    float c = hash(i+vec2(0.0,1.0)), d = hash(i+vec2(1.0,1.0));
    return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
  }
  float fbm(vec2 p){
    float v = 0.0, a = 0.5;
    for(int i=0;i<4;i++){ v += a*noise(p); p = p*2.03 + vec2(1.7,9.2); a *= 0.5; }
    return v;
  }

  // arco-íris físico vermelho -> violeta (contínuo, SEM wrap/fract)
  vec3 rainbow(float t){
    t = clamp(t, 0.0, 1.0) * 5.0;
    vec3 col = mix(vec3(1.00,0.16,0.22), vec3(1.00,0.55,0.10), clamp(t,0.0,1.0));
    col = mix(col, vec3(1.00,0.88,0.18), clamp(t-1.0,0.0,1.0));
    col = mix(col, vec3(0.18,0.90,0.45), clamp(t-2.0,0.0,1.0));
    col = mix(col, vec3(0.12,0.55,1.00), clamp(t-3.0,0.0,1.0));
    col = mix(col, vec3(0.58,0.26,1.00), clamp(t-4.0,0.0,1.0));
    return col;
  }

  void main(){
    vec2 uv = vPos;
    uv.x *= 1.7; // isotropia (plano 20x12)

    // saída da luz: girdle direito (fixo — o girdle é um círculo)
    vec2 d = uv - uExit;
    float radius = length(d);
    float ang = atan(d.y, d.x);

    // ondulação aquarela: mexe nas bordas e na cor, devagar
    float wob = (fbm(vec2(radius*3.0 - uTime*0.22, ang*4.0)) - 0.5) * 0.14;

    float halfFan = 0.42;                    // meia-abertura (~24 graus)
    float a = (ang + wob) / halfFan;         // -1..1 dentro do leque
    float t = clamp(0.5 - 0.5*a, 0.0, 1.0);  // vermelho em cima -> violeta embaixo

    float fan  = smoothstep(1.0, 0.82, abs(a));  // dentro do leque, bordas suaves
    float side = smoothstep(-0.04, 0.05, d.x);   // só à direita do prisma

    // frente irregular que avança com o progresso
    float front = uProgress*1.35 - radius
                + (fbm(vec2(ang*3.0, radius*2.0 - uTime*0.18)) - 0.5)*0.12;
    float grow = smoothstep(0.0, 0.10, front);
    float tip  = grow * (1.0 - smoothstep(0.10, 0.45, front)); // brilho na frente

    // luz "correndo" para fora ao longo dos raios
    float stream = 0.72 + 0.55 * fbm(vec2(radius*5.0 - uTime*0.8, t*9.0));

    // esvai com a distância
    float fade = smoothstep(1.45, 0.12, radius);

    vec3 col = rainbow(t + wob*0.4);
    float strength = fan * side * grow * fade * stream * uProgress * 0.9
                   + tip * fan * side * 0.45;

    // núcleo branco na saída — pequeno, BRANCO PURO e mascarado pelo leque:
    // somado fora de col*strength pra não vazar as pontas do arco-íris num
    // disco rosa/roxo ao redor do exit (ficava feio e lavava as cores)
    float core = (1.0 - smoothstep(0.0, 0.07, radius)) * uProgress * side * fan;

    // aditivo puro sobre o preto
    gl_FragColor = vec4(col * strength + vec3(1.0) * core, 1.0);
  }
`;

// paralaxe: o plano do espectro está em z=-2.6 (dist. 7.6 da câmera) e o
// diamante em z=0 (dist. 5) — pra coincidirem NA TELA, escala-se por 7.6/5
const PARALLAX = 7.6 / 5;

// saída em coords do shader (plano 20x12, uv.x*1.7) com paralaxe — fixo
// porque o girdle é um círculo. Fica em 55% do raio, DENTRO da silhueta:
// o núcleo branco some atrás da pedra e o leque emerge de trás do prisma,
// já aberto e colorido na borda direita — zero vão entre pedra e espectro
const EXIT_X = GIRDLE_R * 0.55 * S * PARALLAX * (1.7 / 20);
const EXIT_Y = (BEAM_Y * PARALLAX) / 12;

function Spectrum({ start }: { start: Start }) {
  // material imperativo: uniforms são NOSSO objeto, sem diffing de props
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uExit: { value: new THREE.Vector2(EXIT_X, EXIT_Y) },
        },
        vertexShader: specVert,
        fragmentShader: specFrag,
        transparent: true,
        depthWrite: false,
        // depthTest LIGADO: o diamante (opaco, desenha antes) escreve depth e
        // OCLUI o plano do espectro (z=-2.6) — a pedra fica NA FRENTE do leque
        depthTest: true,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );
  useEffect(() => () => material.dispose(), [material]);
  useFrame(() => {
    const t = elapsed(start);
    material.uniforms.uTime.value = t;
    material.uniforms.uProgress.value = ss(T_IMPACT, T_SPEC_END, t);
  });
  return (
    <mesh
      position={[0, 0, -2.6]}
      scale={[20, 12, 1]}
      frustumCulled={false}
      renderOrder={-1}
      material={material}
    >
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

/* ---------------- Cena ---------------- */
export function IntroScene({
  start,
  onReady,
}: {
  start: Start;
  onReady: () => void;
}) {
  return (
    <Canvas
      className="intro-canvas"
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <color attach="background" args={["#000000"]} />

      {/* tudo dentro do Suspense: a timeline (Ready) só ancora quando
          GLTF + HDR estão prontos — nada de cena pela metade */}
      <Suspense fallback={null}>
        <Ready onReady={onReady} />
        <Spectrum start={start} />
        <Beam start={start} />
        <Diamond start={start} />
      </Suspense>

      <EffectComposer>
        <Bloom
          intensity={0.85}
          luminanceThreshold={0.7}
          luminanceSmoothing={0.25}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
