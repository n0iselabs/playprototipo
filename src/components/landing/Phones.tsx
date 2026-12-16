import { heroOptions } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Phones() {
  return (
    <section id="celulares" className="scroll-mt-28 bg-paper section-pad text-ink">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="section-title lg:col-span-7">iPhone e Xiaomi lacrados.</h2>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="body-large">
              Originais, com garantia. Trabalhamos também com Realme. Mande o modelo e a cor.
            </p>
            <WhatsAppButton message={heroOptions[3].message} className="mt-7">
              Consultar modelo
            </WhatsAppButton>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-ink/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-3xl text-base leading-relaxed text-ink/70">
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
