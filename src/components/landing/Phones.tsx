import parede from "@/assets/photos/parede-games-acessorios.webp";
import vitrine from "@/assets/photos/vitrine-celulares.webp";
import { messages } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Phones() {
  return (
    <section
      id="celulares"
      className="relative overflow-hidden scroll-mt-28 bg-night section-pad text-paper"
    >
      <div className="site-container relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <h2 data-anim="clip" className="section-title lg:col-span-6">
            iPhone e Xiaomi lacrados.
          </h2>
          <div className="lg:col-span-6">
            <p data-anim="right" className="body-large">
              Originais, com garantia. Trabalhamos também com Realme. Mande o modelo e a cor.
            </p>
            <WhatsAppButton message={messages.celular} className="mt-7">
              Consultar modelo
            </WhatsAppButton>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
          <img
            data-anim="left"
            src={vitrine}
            alt="Vitrine da PLAY com iPhones e celulares Xiaomi"
            className="h-64 w-full rounded object-cover sm:h-96 lg:col-span-5 lg:h-[460px]"
            width={382}
            height={510}
            loading="lazy"
          />
          <img
            data-anim="right"
            src={parede}
            alt="Parede da PLAY com fones, cabos, carregadores e caixas de PS5"
            className="h-64 w-full rounded object-cover sm:h-96 lg:col-span-7 lg:h-[460px]"
            width={680}
            height={510}
            loading="lazy"
          />
        </div>
        <div
          data-anim="up"
          className="mt-8 flex flex-col gap-5 border-t border-paper/15 pt-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="max-w-3xl text-base leading-relaxed text-paper/70">
            Na loja também: fones, caixas de som, carregadores, cabos, capinhas e smartwatches.
          </p>
          <WhatsAppButton message="Oi, PLAY! Procuro um acessório: " className="shrink-0 px-4">
            Perguntar por um acessório
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
