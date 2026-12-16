import { ArrowUpRight } from "lucide-react";

import { games, whatsappUrl } from "@/data/play";
import { cn } from "@/lib/utils";

export function Games() {
  return (
    <section id="games" className="scroll-mt-28 bg-surface section-pad text-ink">
      <div className="site-container">
        <h2 className="section-title max-w-[780px]">Seu próximo jogo começa numa mensagem.</h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {games.map((game, index) => (
            <a
              key={game.title}
              href={whatsappUrl(game.message)}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "group flex flex-col justify-between rounded p-6 transition-transform hover:-translate-y-1 sm:p-8",
                index === 0
                  ? "on-dark min-h-[320px] bg-night text-paper lg:col-span-7 lg:row-span-2 lg:min-h-[480px]"
                  : "min-h-[210px] border border-ink/12 bg-paper text-ink lg:col-span-5",
              )}
            >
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
                <p className={cn("max-w-md text-base leading-relaxed", index === 0 ? "text-paper/70" : "text-ink/65")}>
                  {game.description}
                </p>
                <span className="mt-5 inline-flex min-h-12 items-center font-extrabold underline underline-offset-4">
                  {game.action}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
