import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { games, whatsappUrl } from "@/data/play";
import { cn } from "@/lib/utils";

export function Games() {
  return (
    <section
      id="games"
      className="relative overflow-hidden scroll-mt-28 bg-panel section-pad text-paper"
    >
      <div className="site-container relative">
        <h2 data-anim="clip" className="section-title max-w-[780px]">
          Seu próximo jogo começa numa mensagem.
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {games.map((game, index) => (
            <a
              key={game.title}
              data-anim={index === 0 ? "left" : "right"}
              style={{ "--d": `${index * 160}ms` } as CSSProperties}
              href={whatsappUrl(game.message)}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "group flex flex-col gap-6 rounded p-6 sm:flex-row sm:items-stretch transition-transform hover:-translate-y-1 sm:p-8",
                index === 0
                  ? "min-h-[320px] bg-night text-paper lg:col-span-7 lg:row-span-2 lg:min-h-[480px]"
                  : "border border-paper/12 bg-night text-paper lg:col-span-5",
              )}
            >
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-5">
                  <h3
                    className={cn(
                      "font-display font-extrabold tracking-[-0.04em]",
                      index === 0 ? "text-6xl sm:text-7xl" : "text-3xl",
                    )}
                  >
                    {game.title}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-7 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <div className="mt-12">
                  <p
                    className={cn(
                      "max-w-md text-base leading-relaxed",
                      index === 0 ? "text-paper/70" : "text-paper/65",
                    )}
                  >
                    {game.description}
                  </p>
                  <span className="mt-5 inline-flex min-h-12 items-center font-extrabold underline underline-offset-4">
                    {game.action}
                  </span>
                </div>
              </div>
              {!game.photo && (
                <span aria-hidden="true" className="play-mark hidden self-center sm:block" />
              )}
              {game.photo && (
                <img
                  data-anim="zoom"
                  src={game.photo.src}
                  alt={game.photo.alt}
                  width={game.photo.width}
                  height={game.photo.height}
                  loading="lazy"
                  className={cn(
                    "photo-hover order-first w-full rounded object-cover sm:order-none",
                    index === 0
                      ? "h-80 sm:h-auto sm:w-[44%] sm:max-w-[287px]"
                      : "h-48 sm:h-52 sm:w-44 sm:shrink-0",
                  )}
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
