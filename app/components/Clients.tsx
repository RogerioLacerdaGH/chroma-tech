import { CLIENTS, asset, type Client } from "./content";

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
  const { name, segment, desc, url, shot, color } = client;
  // domínio limpo pra barra do "navegador" do print
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="rise group relative grid overflow-hidden rounded-2xl p-3 text-base transition duration-300 hover:-translate-y-1 sm:p-4 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-8"
      style={{
        background: color,
        animationDelay: `${index * 0.12}s`,
      }}
    >
      {/* moldura de navegador: deixa claro que o print é um site no ar */}
      <div className="relative overflow-hidden rounded-xl bg-base">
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
          <span className="truncate text-[11px] text-white/45 sm:text-[12px]">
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

      <div className="mt-5 px-1 pb-2 md:mt-0 md:pr-4 md:pb-0">
        <span className="text-sm font-medium">
          {segment}
        </span>
        <h3 className="font-display mt-2 text-2xl leading-tight font-bold sm:text-3xl">
          {name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed font-medium sm:text-[15px]">
          {desc}
        </p>
        <span className="mt-6 inline-flex items-center gap-2 text-[1rem] font-semibold transition ">
          Ver o site
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}
