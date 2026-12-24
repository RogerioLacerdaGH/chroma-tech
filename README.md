# Chroma Tech — Core de Identidade da Marca

## Nome

**Chroma Tech** (uso corrente: **Chroma**)

- Grafia oficial: `Chroma Tech` — "C" e "T" maiúsculos em texto corrido; `chroma` em minúsculas no wordmark/logo.
- Pronúncia: /crô-ma/ — igual em PT, EN, ES e IT.
- Nunca escrever: "Croma Tech", "ChromaTech" (junto), "CHROMA TECH" em texto corrido.

## Origem e significado

Do grego **χρῶμα (chrôma)**: cor. Na física, chroma é o que emerge quando a luz branca atravessa um prisma — um único feixe revelando todo o espectro que sempre esteve ali.

É a metáfora central da marca: **o cliente chega com um problema bruto (luz branca); a Chroma o atravessa e revela o espectro de soluções possíveis.** Software como refração — transformar o indistinto em nítido, colorido e utilizável.

## Frase de posicionamento

> **Todo o espectro do software.**

Variações de apoio (usar conforme o contexto, nunca todas juntas):
- "Do problema bruto à solução em cores."
- "Software que revela o que sua ideia pode ser."
- "Refração de ideias em produto."

## Missão

Construir sistemas web e produtos SaaS sob medida — do backend à interface — com a profundidade técnica de engenharia e a clareza de quem traduz complexidade em software que funciona.

## Personalidade da marca

| Somos | Não somos |
|---|---|
| Precisos (engenharia de verdade) | Burocráticos |
| Luminosos (clareza na comunicação) | Espalhafatosos |
| Espectrais (versáteis: full-stack, IA, dados) | Genéricos ("fazemos tudo") |
| Diretos | Frios |

**Tom de voz:** técnico sem jargão desnecessário. Explica como um engenheiro sênior explicaria a um sócio inteligente de outra área. Português claro; termos em inglês apenas quando são o nome da coisa (deploy, backend), nunca por afetação.

## Identidade visual

### Conceito
Luz, vidro e refração. O fundo é escuro e o espectro entra em **blocos de cor chapada** (cartões, faixas, botões), com texto escuro por cima. Sem brilho neon nem névoa colorida.

### Paleta

| Papel | Cor | Hex |
|---|---|---|
| Base (fundo) | Preto-azulado profundo | `#0A0A0F` |
| Superfície | Grafite | `#16161D` |
| Texto primário | Branco quente | `#F5F5F0` |
| Texto secundário | Cinza névoa | `#8A8A94` |
| Espectro (acentos) | Gradiente espectral | `#FF3B6B → #FFB03B → #3BFFA8 → #3B9EFF → #A83BFF` |

**Regra do espectro:** o gradiente completo aparece em no máximo um elemento por tela (borda do hero, hover de CTA, detalhe do logo). Nunca em blocos grandes. Nunca em texto corrido.

### Tipografia
- **Display / títulos:** Space Grotesk (geométrica, técnica, personalidade sem ruído)
- **Corpo / UI:** Inter
- **Código / detalhes técnicos:** JetBrains Mono

### Logo
Wordmark `chroma` em minúsculas, com **uma única letra atravessada por dispersão espectral** (RGB split sutil). Símbolo isolado: prisma triangular minimalista em traço fino, para favicon e avatar.

### Motivos visuais recorrentes
- Prisma 3D com dispersão de luz (hero do site)
- Vidro com refração e aberração cromática (`MeshTransmissionMaterial`)
- RGB split sutil em hovers e transições
- Linhas finas de espectro como divisores de seção

### Anti-padrões visuais
- Arco-íris literal ou cores chapadas saturadas em área grande
- Gradiente espectral em fundo de seção inteira
- Mais de um elemento espectral competindo na mesma tela
- Estética "cyberpunk neon" — a referência é vidro e luz, não letreiro

## Aplicação em código (referência rápida)

```
Stack do site: Next.js (App Router) + TypeScript + Tailwind
3D:            React Three Fiber + drei + @react-three/postprocessing
Efeitos-chave: MeshTransmissionMaterial (chromaticAberration),
               ChromaticAberration (postprocessing), shaders de gradiente
Nota:          componentes 3D são client components ("use client")
               importados com next/dynamic { ssr: false }
```

## Uma frase para lembrar

**A Chroma é o prisma: o cliente traz a luz, nós revelamos o espectro.**