import { asset, DEMO_PHOTO, type Service } from "./content";
import { Icon } from "./Icons";

/**
 * Uma tela por serviço, com cara de produto de verdade: claro, sóbrio, com
 * dado plausível dentro. Tudo em `em`: escala junto com a carta (Cards.tsx).
 */
export function ServiceScene({ id }: { id: Service["id"] }) {
  const Scene = SCENES[id];
  return (
    <div
      aria-hidden
      className="relative h-full overflow-hidden rounded-[0.6em] bg-white text-[#1c1c22]"
    >
      <Scene />
    </div>
  );
}

/* conversa de WhatsApp marcando um horário */
function ChatScene() {
  const mine = "self-end rounded-tr-none bg-[#d9fdd3]";
  const theirs = "self-start rounded-tl-none bg-white";
  const bubble =
    "max-w-[88%] rounded-[0.55em] px-[0.7em] py-[0.42em] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]";
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      <div className="flex items-center gap-[0.6em] bg-white px-[0.8em] py-[0.55em]">
        <span className="grid h-[2.1em] w-[2.1em] place-items-center rounded-full bg-[#25d366] text-white">
          <Icon id="whatsapp" className="h-[1.45em] w-[1.45em]" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.95em] font-semibold">Clínica</span>
          <span className="block text-[0.75em] text-[#667781]">online</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[0.5em] px-[0.8em] text-[0.93em] leading-snug">
        <span className={`${bubble} ${mine}`}>consegue me encaixar hoje?</span>
        <span className={`${bubble} ${theirs}`}>
          Consigo sim! Tenho 15h ou 17h, qual fica melhor pra você?
        </span>
        <span className={`${bubble} ${mine}`}>15h</span>
        <span className={`${bubble} ${theirs}`}>Fechado, te espero às 15h 😊</span>
      </div>
    </div>
  );
}

/* painel: vendas, nota e estoque na mesma tela */
function SystemScene() {
  const orders = [
    ["Tênis preto 42", "R$ 189"],
    ["Mochila azul", "R$ 129"],
  ];
  const stock: [string, number][] = [
    ["Tênis", 0.8],
    ["Mochila", 0.5],
    ["Boné", 0.12],
  ];
  return (
    <div className="flex h-full flex-col justify-between p-[1em] text-[0.88em]">
      <div>
        <span className="text-[0.88em] text-[#6b6b75]">Vendas de hoje</span>
        <span className="font-display block text-[1.9em] leading-tight font-bold">
          R$ 2.480
        </span>
      </div>
      <div className="border-t border-black/10">
        {orders.map(([item, price]) => (
          <div
            key={item}
            className="flex items-center justify-between border-b border-black/10 py-[0.55em]"
          >
            <span>
              <span className="block font-semibold">{item}</span>
              <span className="flex items-center gap-[0.3em] text-[0.86em] text-[#167a41]">
                <Icon id="receipt" className="h-[1.2em] w-[1.2em]" />
                Nota emitida
              </span>
            </span>
            <span className="font-semibold">{price}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[0.5em]">
        <span className="text-[0.88em] text-[#6b6b75]">Estoque</span>
        {stock.map(([name, level]) => {
          const low = level < 0.2;
          return (
            <span key={name} className="flex items-center gap-[0.7em]">
              <span className="w-[4.4em]">{name}</span>
              <span className="h-[0.45em] flex-1 rounded-full bg-black/8">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${level * 100}%`, background: low ? "#e5484d" : "#1c1c22" }}
                />
              </span>
              <span className={`w-[4em] text-right text-[0.86em] ${low ? "font-semibold text-[#d13438]" : "text-[#6b6b75]"}`}>
                {low ? "Repor" : "Ok"}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* loja no ar, com o produto e o botão de comprar */
function SiteScene() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-[0.35em] bg-[#ececef] px-[0.8em] py-[0.55em]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[0.5em] w-[0.5em] rounded-full bg-black/20" />
        ))}
        <span className="ml-[0.5em] flex-1 rounded-[0.4em] bg-white px-[0.8em] py-[0.2em] text-[0.74em] text-[#6b6b75]">
          suaempresa.com.br
        </span>
      </div>
      {/* multiply funde o branco da foto com o fundo da vitrine */}
      <div className="min-h-0 flex-1 bg-[#ebe8e3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(DEMO_PHOTO)}
          alt=""
          width={760}
          height={628}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-contain p-[0.5em] mix-blend-multiply"
        />
      </div>
      <div className="flex items-center justify-between p-[0.9em]">
        <span className="leading-tight">
          <span className="block text-[0.95em] font-semibold">Tênis preto</span>
          <span className="block text-[0.9em] text-[#6b6b75]">R$ 189</span>
        </span>
        <span className="rounded-[0.5em] bg-[#1c1c22] px-[1.1em] py-[0.6em] text-[0.92em] font-semibold text-white">
          Comprar
        </span>
      </div>
    </div>
  );
}

/* o que já vendeu (cheio) e o que a IA prevê (tracejado) */
function ForecastScene() {
  return (
    <div className="flex h-full flex-col p-[1em] text-[0.88em]">
      <span className="text-[0.88em] text-[#6b6b75]">Tênis preto, próximo mês</span>
      <span className="font-display block text-[1.9em] leading-tight font-bold">
        +38% de vendas
      </span>
      <div className="relative mt-[0.6em] min-h-0 flex-1">
        <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {[20, 53, 86, 119].map((y) => (
            <path key={y} d={`M0 ${y}H200`} stroke="#000" strokeOpacity="0.08" vectorEffect="non-scaling-stroke" />
          ))}
          <path
            d="M0 98 24 88 46 94 70 74 94 80 116 66"
            fill="none"
            stroke="#1c1c22"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M116 66 140 50 164 42 198 14"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.5"
            strokeDasharray="5 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="mt-[0.4em] flex justify-between text-[0.86em] text-[#6b6b75]">
        <span>Hoje</span>
        <span>Previsão</span>
      </div>
      <div className="mt-[0.8em] rounded-[0.5em] bg-[#fdf0dc] px-[0.8em] py-[0.6em] font-semibold text-[#8a4b00]">
        Compre 40 pares até dia 12
      </div>
    </div>
  );
}

const SCENES = {
  "whatsapp-bot": ChatScene,
  sistemas: SystemScene,
  "landing-page": SiteScene,
  analytics: ForecastScene,
} satisfies Record<Service["id"], () => React.ReactNode>;
