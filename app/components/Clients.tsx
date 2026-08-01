import { CLIENTS, asset, type Client } from "./content";
import { rgba } from "./Cards";

/**
 * Prova de trabalho: cada cliente é uma faixa larga com o print do site à
 * esquerda e o contexto à direita (empilhado no celular). Formato pensado
 * para funcionar bem com UM cliente e crescer só empilhando faixas — nada de
 * grade meia-vazia enquanto a lista é curta.
 *
 * O card inteiro é o link para o site publicado.
 */
export function Clients() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 sm:gap-10">
      {CLIENTS.map((client, i) => (
        <ClientRow key={client.id} client={client} index={i} />
      ))}
    </div>
  );
}

function ClientRow({ client, index }: { client: Client; index: number }) {
  const { name, segment, desc, url, shot, tags, color } = client;
  // domínio limpo pra barra do "navegador" do print
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="rise group grain relative grid overflow-hidden rounded-2xl p-4 transition duration-300 hover:-translate-y-1 sm:p-6 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-8"
      style={{
        animationDelay: `${index * 0.12}s`,
        background: `
          radial-gradient(110% 80% at 85% 10%, ${rgba(color, 0.28)} 0%, ${rgba(color, 0.08)} 38%, rgba(10,10,15,0.92) 72%),
          linear-gradient(160deg, #16161d 0%, #0a0a0f 100%)`,
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      {/* borda e brilho na cor do cliente, só no hover (não dá pra fazer em
          style inline — daí a camada por cima) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${rgba(color, 0.45)}, 0 0 40px ${rgba(color, 0.18)}`,
        }}
      />

      {/* moldura de navegador: deixa claro que o print é um site no ar */}
      <div className="relative overflow-hidden rounded-xl border border-white/8 bg-black/40">
        <div className="flex items-center gap-2 border-b border-white/8 px-3 py-2">
          <span className="flex gap-1.5" aria-hidden>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <i
                key={c}
                className="h-2 w-2 rounded-full opacity-60"
                style={{ background: c }}
              />
            ))}
          </span>
          <span className="truncate font-mono text-[10px] tracking-[0.08em] text-white/40 sm:text-[11px]">
            {host}
          </span>
        </div>
        {/* `output: export` desliga o otimizador do next/image de qualquer
            forma; o print já vai como webp de ~30KB. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(shot)}
          alt={`Site de ${name}`}
          width={1200}
          height={680}
          loading="lazy"
          decoding="async"
          className="block aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-5 md:mt-0">
        <span className="font-mono text-[10px] tracking-[0.2em] text-muted sm:text-[11px]">
          {segment.toUpperCase()}
        </span>
        <h3 className="font-display mt-2 text-2xl leading-tight font-semibold text-white sm:text-3xl">
          {name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
          {desc}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="mt-6 inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.15em] text-white/80 transition group-hover:text-white">
          VER O SITE
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
        <div
          className="mt-5 h-[2px] w-10 rounded transition-all duration-300 group-hover:w-16"
          style={{ background: color }}
        />
      </div>
    </a>
  );
}
