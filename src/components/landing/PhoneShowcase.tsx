import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { phones } from "@/data/phones";
import { useDragScroll } from "@/hooks/use-drag-scroll";

import { PhoneArt } from "./PhoneArt";

export function PhoneShowcase() {
  const { ref: track, handlers } = useDragScroll<HTMLUListElement>();
  const scroll = (direction: number) =>
    track.current?.scrollBy({ left: direction * 320, behavior: "smooth" });

  return (
    <section id="vitrine" className="overflow-hidden bg-night section-pad text-paper tex-play">
      <div className="site-container flex items-end justify-between gap-6">
        <h2 data-anim="clip" className="section-title">
          Celulares na vitrine.
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => scroll(direction)}
              aria-label={direction < 0 ? "Celulares anteriores" : "Próximos celulares"}
              className="btn-cut grid size-12 place-items-center bg-paper/10 hover:bg-paper/20"
            >
              {direction < 0 ? <ArrowLeft className="size-5" /> : <ArrowRight className="size-5" />}
            </button>
          ))}
        </div>
      </div>
      <div className="site-container">
        <ul
          ref={track}
          {...handlers}
          data-anim="up"
          className="review-track drag-track mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto"
        >
          {phones.map((phone) => (
            <li key={phone.id} className="w-[72vw] shrink-0 snap-start sm:w-72">
              <Link
                to="/celular/$id"
                params={{ id: phone.id }}
                className="group flex h-full flex-col rounded-md border border-paper/12 bg-panel p-6 transition-colors hover:border-brand-aqua"
              >
                <PhoneArt
                  tone={phone.tone}
                  view="pair"
                  className="phone-pair mx-auto w-full max-w-60"
                />
                <h3 className="mt-6 font-display text-2xl font-extrabold">{phone.name}</h3>
                <span className="btn-cut mt-4 inline-flex min-h-12 items-center justify-center bg-cta font-display text-sm font-extrabold text-ink">
                  Ver aparelho
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
