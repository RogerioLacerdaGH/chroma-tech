import { asset, CLIENTS, type Client } from "./content";

/**
 * Trabalho entregue, em destaque: à esquerda o que o site faz pelo cliente, à
 * direita o print grande, saindo pela borda do cartão. Sem `url` (site fora do
 * ar) o cartão continua valendo como portfólio, só não oferece o botão.
 */
export function Clients() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-6">
      {CLIENTS.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </div>
  );
}

function ClientCard({ client: { name, desc, url, shot, color } }: { client: Client }) {
  return (
    <article
      className="grid overflow-hidden rounded-2xl text-base lg:h-[32rem] lg:grid-cols-[23rem_1fr] lg:gap-12"
      style={{ background: color }}
    >
      <div className="px-6 pt-7 lg:self-center lg:py-12 lg:pr-0 lg:pl-12">
        <h3 className="font-display text-[1.65rem] leading-[1.05] font-bold tracking-tight lg:text-[2.3rem]">
          {name}
        </h3>
        <p className="mt-3 text-[1.02rem] leading-relaxed font-medium lg:mt-4 lg:text-[1.1rem]">
          {desc}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-base px-7 font-semibold text-text transition hover:opacity-90 lg:inline-flex"
          >
            Abrir o site
          </a>
        )}
      </div>

      <div className="relative mt-7 h-[17rem] sm:h-[24rem] lg:mt-0 lg:h-auto">
        {/* `output: export` desliga o otimizador do next/image de qualquer
            forma; o print já vai em webp. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(shot)}
          alt={`Página inicial do site ${name}`}
          width={1600}
          height={907}
          loading="lazy"
          decoding="async"
          className="absolute top-0 left-6 w-[46rem] max-w-none rounded-tl-xl lg:top-12 lg:left-0 lg:w-[60rem] lg:rounded-l-xl"
        />
      </div>
    </article>
  );
}
