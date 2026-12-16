import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { PhoneArt } from "@/components/landing/PhoneArt";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { cn } from "@/lib/utils";

const brands = [
  { name: "iPhone", tone: 1, message: "Oi, PLAY! Procuro um iPhone: " },
  { name: "Xiaomi", tone: 0, message: "Oi, PLAY! Procuro um Xiaomi: " },
  { name: "Realme", tone: 2, message: "Oi, PLAY! Procuro um Realme: " },
];

/* Celulares: seção clara, a marca escolhida troca o aparelho em tamanho grande. */
export function PhonesSection() {
  const [index, setIndex] = useState(0);
  const brand = brands[index]!;

  return (
    <section
      id="celulares"
      className="scroll-mt-28 overflow-hidden bg-[#e9f1f2] text-ink tex-lines"
    >
      <div className="site-container grid gap-10 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="pb-6 lg:col-span-6 lg:pb-28">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
            Qual vai ser o seu próximo?
          </h2>
          <div
            role="group"
            aria-label="Escolha a marca"
            className="mt-10 flex flex-col items-start"
          >
            {brands.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                className={cn(
                  "flex min-h-14 items-center gap-4 font-display text-3xl font-extrabold transition-all duration-300 sm:text-5xl",
                  i === index ? "text-ink" : "text-ink/30",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-5 bg-[#0b7f9f] transition-all duration-300 [clip-path:polygon(0_0,100%_50%,0_100%)]",
                    i === index ? "w-4" : "w-0",
                  )}
                />
                {item.name}
              </button>
            ))}
          </div>
          <p className="mt-6 max-w-md text-lg text-ink/70">
            Originais, lacrados e com garantia. Diga o modelo e a cor.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <WhatsAppButton message={brand.message}>Consultar {brand.name}</WhatsAppButton>
            <Link
              to="/celulares"
              className="inline-flex min-h-11 items-center gap-1.5 font-extrabold underline underline-offset-4"
            >
              Venda e assistência
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="relative min-h-[380px] lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-0 top-[18%] bg-cta [clip-path:polygon(0_0,100%_22%,100%_100%,0_100%)]"
          />
          <div key={brand.name} className="phone-swap absolute inset-x-0 -bottom-16 lg:-bottom-28">
            <PhoneArt
              tone={brand.tone}
              view="pair"
              className="mx-auto w-full max-w-[560px] -rotate-6 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
