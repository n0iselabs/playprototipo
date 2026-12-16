import { Star } from "lucide-react";
import { useState } from "react";

import { heroOptions } from "@/data/play";
import { cn } from "@/lib/utils";

import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  const [selectedId, setSelectedId] = useState<(typeof heroOptions)[number]["id"]>("ps5");
  const selected = heroOptions.find((option) => option.id === selectedId) ?? heroOptions[0];

  return (
    <section id="inicio" className="on-dark bg-night pb-20 pt-40 text-paper sm:pb-24 lg:pb-28 lg:pt-48">
      <div className="site-container grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <h1 className="max-w-[820px] font-display text-[clamp(2.75rem,6.3vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
            PS5, jogos e celulares. <span className="block">Peça de onde estiver no ABC.</span>
          </h1>
          <p className="mt-7 max-w-[650px] text-lg leading-relaxed text-paper/72 sm:text-xl">
            Loja física em Rio Grande da Serra, com nota 5,0 no Google. Escolha pelo WhatsApp, pague em até 12x no cartão e combine a entrega.
          </p>
          <div className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded bg-rating px-4 py-3 text-sm font-extrabold text-ink">
            <Star aria-hidden="true" className="size-5 fill-current" />
            <span>5,0 no Google · 193 avaliações (loja Centro)</span>
          </div>
        </div>

        <div className="brand-frame">
          <div className="rounded bg-night p-5 sm:p-7">
            <p className="font-display text-xl font-extrabold">O que você procura?</p>
            <div className="mt-5 grid grid-cols-2 gap-2" aria-label="Escolha o assunto do atendimento">
              {heroOptions.map((option, index) => {
                const isSelected = option.id === selected.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(option.id)}
                    className={cn(
                      "min-h-12 rounded border px-3 py-3 text-sm font-bold transition-colors",
                      index === heroOptions.length - 1 && "col-span-2",
                      isSelected
                        ? "border-paper bg-paper text-ink"
                        : "border-paper/20 bg-transparent text-paper hover:border-paper/50 hover:bg-paper/5",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="relative mt-6 rounded bg-paper p-4 text-ink before:absolute before:-top-2 before:left-6 before:size-4 before:rotate-45 before:bg-paper">
              <p aria-live="polite" className="relative min-h-12 text-sm leading-relaxed">
                {selected.message}
              </p>
            </div>

            <WhatsAppButton message={selected.message} className="mt-5 w-full">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
