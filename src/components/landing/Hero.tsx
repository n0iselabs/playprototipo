import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { slideImage, slides } from "@/data/slides";
import { cn } from "@/lib/utils";

import { PhoneArt } from "./PhoneArt";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  useEffect(() => {
    if (!playing || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => goTo(active + 1), 6000);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  return (
    <section
      id="inicio"
      aria-roledescription="carrossel"
      aria-label="Destaques da PLAY"
      className="on-dark relative isolate flex min-h-[100svh] overflow-hidden bg-night text-paper"
    >
      {slides.map((slide, index) => {
        const current = index === active;
        const desktop = slideImage(slide.id, "desktop");
        const mobile = slideImage(slide.id, "mobile") ?? desktop;
        const Title = index === 0 ? "h1" : "h2";
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${slides.length}`}
            inert={!current}
            className={cn(
              "absolute inset-0 flex items-end transition-opacity duration-700 lg:items-center",
              current ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {desktop ? (
              <picture>
                <source media="(min-width: 768px)" srcSet={desktop} />
                <img
                  src={mobile}
                  alt=""
                  className="absolute inset-0 size-full object-cover object-top md:object-right"
                />
              </picture>
            ) : (
              <div aria-hidden="true" className={`slide-art slide-art-${index} absolute inset-0`}>
                <PhoneArt
                  tone={index}
                  className="absolute right-[6%] top-[14%] w-32 rotate-6 md:w-56 lg:top-[18%] lg:w-72"
                />
                <PhoneArt
                  tone={index + 1}
                  className="absolute right-[34%] top-[20%] w-24 -rotate-12 opacity-70 md:right-[26%] md:w-44 lg:top-[30%] lg:w-52"
                />
              </div>
            )}
            <div aria-hidden="true" className="slide-shade absolute inset-0" />

            <div className="site-container relative pb-44 pt-36 lg:pb-16">
              <Title
                className={cn(
                  "max-w-[760px] text-balance font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em]",
                  current && "enter",
                )}
              >
                {slide.title}
              </Title>
              <p
                className={cn(
                  "mt-5 max-w-[520px] text-lg text-paper/85",
                  current && "enter [--d:150ms]",
                )}
              >
                {slide.text}
              </p>
              <div
                className={cn(
                  "mt-8 flex flex-col gap-3 sm:flex-row",
                  current && "enter [--d:300ms]",
                )}
              >
                <WhatsAppButton message={slide.message} className="">
                  Chamar no WhatsApp
                </WhatsAppButton>
                <Link
                  to={slide.to}
                  className="btn-cut inline-flex min-h-11 w-fit items-center justify-center bg-paper/15 px-7 font-display text-sm font-extrabold backdrop-blur-md hover:bg-paper/25"
                >
                  {slide.action}
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      <div className="site-container pointer-events-none absolute inset-x-0 bottom-6 flex items-center gap-3 [&>*]:pointer-events-auto">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Slide anterior"
          className="btn-cut grid size-11 place-items-center bg-paper/15 hover:bg-paper/25"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Próximo slide"
          className="btn-cut grid size-11 place-items-center bg-paper/15 hover:bg-paper/25"
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pausar os slides" : "Continuar os slides"}
          className="btn-cut grid size-11 place-items-center bg-paper/15 hover:bg-paper/25"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        <div className="ml-2 flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para o slide ${index + 1}`}
              aria-current={index === active}
              className="grid h-11 w-10 place-items-center"
            >
              <span className={cn("h-1 w-full", index === active ? "bg-cta" : "bg-paper/30")} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
