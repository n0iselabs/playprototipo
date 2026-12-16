import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { messages } from "@/data/play";
import { sectionImage } from "@/data/section-images";
import { cn } from "@/lib/utils";

const menu = [
  { name: "PS5", text: "Console e pacotes com jogo.", message: messages.ps5 },
  { name: "Jogos", text: "Diga o título e o console.", message: messages.jogo },
  {
    name: "Controles",
    text: "Controles e consoles: conte o que procura.",
    message: messages.console,
  },
];

/* Games: tela cheia, com a navegação de um menu de console. */
export function GamesSection() {
  const [index, setIndex] = useState(0);
  const item = menu[index]!;
  const image = sectionImage("games");

  return (
    <section
      id="games"
      className="on-dark relative isolate flex min-h-[92svh] scroll-mt-28 items-center overflow-hidden bg-night py-20 text-paper"
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="games-photo absolute inset-x-0 top-0 -z-20 h-[380px] w-full object-cover object-[80%_center] lg:h-full lg:object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-night via-night/60 to-transparent lg:block"
      />

      <div className="site-container w-full pt-64 lg:pt-0">
        <h2 className="max-w-xl font-display text-2xl font-extrabold sm:text-3xl">
          O que você vai jogar?
        </h2>
        <ul className="mt-4">
          {menu.map((entry, i) => (
            <li key={entry.name}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                className={cn(
                  "block py-1 text-left font-display font-extrabold leading-[1.02] tracking-[-0.035em] transition-all duration-300",
                  "text-[clamp(2.75rem,8vw,6rem)]",
                  i === index ? "translate-x-3 text-paper" : "text-paper/25",
                )}
              >
                {entry.name}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-6 min-h-7 text-lg text-paper/80">
          {item.text}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <WhatsAppButton message={item.message}>Perguntar no WhatsApp</WhatsAppButton>
          <Link
            to="/games"
            className="inline-flex min-h-11 items-center gap-1.5 font-extrabold underline underline-offset-4"
          >
            Ver games
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
