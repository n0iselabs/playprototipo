import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { sectionImage } from "@/data/section-images";
import { cn } from "@/lib/utils";

/* left/top: posição do ponto sobre o objeto na foto, em %. */
const items = [
  { name: "Capinhas", left: 25, top: 40, message: "Oi, PLAY! Preciso de capinha para: " },
  {
    name: "Carregadores",
    left: 52,
    top: 25,
    message: "Oi, PLAY! Preciso de carregador ou cabo para: ",
  },
  { name: "Fones", left: 50, top: 50, message: "Oi, PLAY! Quero ver fones: " },
  { name: "Smartwatches", left: 64, top: 56, message: "Oi, PLAY! Quero ver smartwatches: " },
  { name: "Caixas de som", left: 79, top: 64, message: "Oi, PLAY! Quero ver caixas de som: " },
];

/* Acessórios: fundo na cor da marca, os objetos soltos na "bancada" são os controles. */
export function AccessoriesSection() {
  const [index, setIndex] = useState(0);
  const selected = items[index]!;
  const image = sectionImage("acessorios-recorte") ?? sectionImage("acessorios");

  return (
    <section
      id="acessorios"
      className="scroll-mt-28 overflow-hidden tex-player bg-night py-20 text-paper lg:py-28"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            O que falta no seu celular?
          </h2>
          <p className="mt-5 max-w-sm text-lg font-semibold">
            Toque no que procura e mande o modelo do aparelho.
          </p>
          <p aria-live="polite" className="mt-10 font-display text-3xl font-extrabold">
            {selected.name}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <WhatsAppButton message={selected.message}>Consultar</WhatsAppButton>
            <Link
              to="/acessorios"
              className="inline-flex min-h-11 items-center gap-1.5 font-extrabold underline underline-offset-4"
            >
              Ver acessórios
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <img
            src={image}
            alt="Ilustração com capinha, carregador, fones, relógio e caixa de som"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover drop-shadow-[0_24px_18px_rgb(0_0_0/0.28)]"
          />
          <div role="group" aria-label="Tipos de acessório">
            {items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={i === index}
                aria-label={item.name}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                style={{ left: `${item.left}%`, top: `${item.top}%` }}
                className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-8 place-items-center rounded-full ring-2 ring-paper transition-all duration-300",
                    i === index ? "scale-125 bg-night" : "bg-night/55",
                  )}
                >
                  <span className="ml-0.5 h-3 w-2.5 bg-brand-aqua [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                </span>
                {i === index && (
                  <span className="btn-cut pointer-events-none absolute top-full mt-1 whitespace-nowrap bg-night px-3 py-1.5 text-xs font-extrabold text-paper">
                    {item.name}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
