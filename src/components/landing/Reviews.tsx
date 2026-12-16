import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { GOOGLE_REVIEWS_URL, INSTAGRAM_URL } from "@/data/play";
import { reviews } from "@/data/reviews";
import { useDragScroll } from "@/hooks/use-drag-scroll";
import { cn } from "@/lib/utils";

export function Reviews() {
  const { ref: track, handlers } = useDragScroll<HTMLUListElement>();
  const [stopped, setStopped] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index: number) => {
    const list = track.current;
    const next = (index + reviews.length) % reviews.length;
    const card = list?.children[next] as HTMLElement | undefined;
    setActive(next);
    if (!list || !card) return;
    list.scrollTo?.({ left: card.offsetLeft - (list.clientWidth - card.clientWidth) / 2 });
  };

  const onScroll = () => {
    const list = track.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const distance = (card: Element) => {
      const element = card as HTMLElement;
      return Math.abs(element.offsetLeft + element.clientWidth / 2 - middle);
    };
    const cards = Array.from(list.children);
    const closest = cards.reduce(
      (best, card, i) => (distance(card) < distance(cards[best]!) ? i : best),
      0,
    );
    setActive(closest);
  };

  /* Avança sozinho só com a seção visível, sem interação e sem "reduzir movimento". */
  useEffect(() => {
    const list = track.current;
    if (!list || paused || stopped || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
    });
    observer.observe(list);
    const timer = window.setTimeout(() => visible && goTo(active + 1), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  });

  return (
    <section
      id="avaliacoes"
      aria-roledescription="carrossel"
      aria-label="Avaliações no Google"
      className="on-dark tex-play scroll-mt-28 overflow-hidden bg-night section-pad text-paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="site-container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="section-title">Quem comprou, conta.</h2>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
            <span className="inline-flex items-center gap-1.5 font-display text-2xl font-extrabold">
              <Star aria-hidden="true" className="size-6 fill-current text-rating" />
              5,0
            </span>
            <span className="text-paper/70">
              193 avaliações no Google (loja Centro). Duas lojas físicas em Rio Grande da Serra.
            </span>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-x-6">
          {[
            ["Ver no Google", GOOGLE_REVIEWS_URL],
            ["Instagram da loja", INSTAGRAM_URL],
          ].map(([label, url]) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline underline-offset-4"
            >
              {label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ))}
        </div>
      </div>

      <ul
        ref={track}
        {...handlers}
        onScroll={onScroll}
        className="review-track drag-track relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[7vw] py-6 sm:px-[25vw] lg:px-[31vw]"
      >
        {reviews.map((review, index) => (
          <li
            key={review.name}
            className={cn(
              "w-[86vw] shrink-0 snap-center rounded-md p-px transition-all duration-500 sm:w-[50vw] lg:w-[38vw] lg:max-w-[540px]",
              index === active ? "bg-cta" : "scale-[0.93] bg-paper/15 opacity-45",
            )}
          >
            <figure className="flex h-full flex-col rounded-[5px] bg-panel p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div role="img" aria-label="5 de 5 estrelas" className="flex gap-1 text-rating">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} aria-hidden="true" className="size-5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-paper/55">Google · {review.date}</span>
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-relaxed sm:text-lg">
                {review.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-cta font-display text-lg font-extrabold text-ink"
                >
                  {review.name.charAt(0)}
                  <img
                    src={review.photo}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(event) => event.currentTarget.remove()}
                    className="absolute inset-0 size-full object-cover"
                  />
                </span>
                <span className="text-sm font-bold">{review.name}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="site-container mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Avaliação anterior"
          className="btn-cut grid size-12 shrink-0 place-items-center bg-paper/10 hover:bg-paper/20"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Próxima avaliação"
          className="btn-cut grid size-12 shrink-0 place-items-center bg-cta text-ink hover:brightness-110"
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-label={stopped ? "Continuar as avaliações" : "Pausar as avaliações"}
          className="btn-cut grid size-12 shrink-0 place-items-center bg-paper/10 hover:bg-paper/20"
        >
          {stopped ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
        <div aria-hidden="true" className="h-0.5 flex-1 bg-paper/15">
          <div
            className="h-full origin-left bg-cta transition-transform duration-500"
            style={{ transform: `scaleX(${(active + 1) / reviews.length})` }}
          />
        </div>
        <span className="text-sm font-bold tabular-nums text-paper/60">
          {active + 1}/{reviews.length}
        </span>
      </div>
    </section>
  );
}
