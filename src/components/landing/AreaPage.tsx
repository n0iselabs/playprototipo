import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { areas, type Area } from "@/data/areas";
import { whatsappUrl } from "@/data/play";

import { Assistance } from "./Assistance";
import { FinalCta } from "./FinalCta";
import { Games } from "./Games";
import { Phones } from "./Phones";
import { Shell } from "./Shell";
import { Stores } from "./Stores";
import { WhatsAppButton } from "./WhatsAppButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function AreaPage({ slug }: { slug: Area["slug"] }) {
  const area = areas.find((item) => item.slug === slug)!;

  return (
    <Shell key={slug}>
      <section
        id="inicio"
        className="on-dark relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden bg-night pb-12 pt-40 text-paper"
      >
        <img
          src={area.image.src}
          alt={area.image.alt}
          className="kenburns absolute inset-0 -z-20 size-full object-cover"
        />
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
        <div className="site-container">
          <h1 className="enter max-w-[900px] text-balance font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            {area.title}
          </h1>
          <p className="enter mt-5 max-w-[560px] text-lg text-paper/85 [--d:150ms]">{area.intro}</p>
          <div className="enter mt-8 [--d:300ms]">
            <WhatsAppButton message={area.message} className="">
              Chamar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="bg-panel py-16 text-paper lg:py-24">
        <ul className="site-container border-t border-paper/15">
          {area.items.map((item) => (
            <li key={item.title} className="border-b border-paper/15">
              <a
                href={whatsappUrl(item.message)}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-2 py-8 transition-colors hover:text-brand-aqua md:grid-cols-[1.2fr_1fr_auto] md:items-center md:gap-10"
              >
                <h2 className="font-display text-3xl font-extrabold lg:text-5xl">{item.title}</h2>
                <p className="text-paper/70">{item.text}</p>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-aqua">
                  <WhatsAppIcon className="size-5" />
                  Consultar
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {slug === "celulares" && (
        <>
          <Phones />
          <Assistance />
        </>
      )}
      {slug === "games" && <Games />}

      {area.gallery.length > 0 && (
        <section className="bg-night section-pad text-paper">
          <div className="site-container columns-1 gap-4 sm:columns-2 lg:columns-3">
            {area.gallery.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="mb-4 w-full break-inside-avoid rounded-md"
              />
            ))}
          </div>
        </section>
      )}

      <Stores />

      <nav aria-label="Outras áreas" className="bg-night py-14 text-paper">
        <ul className="site-container grid gap-3 sm:grid-cols-3">
          {areas
            .filter((other) => other.slug !== slug)
            .map((other) => (
              <li key={other.slug}>
                <Link
                  to={other.path}
                  className="btn-cut flex min-h-20 items-center justify-between bg-paper/10 px-6 font-display text-xl font-extrabold hover:bg-paper/20"
                >
                  {other.name}
                  <ArrowUpRight aria-hidden="true" className="size-6 text-brand-aqua" />
                </Link>
              </li>
            ))}
        </ul>
      </nav>
      <FinalCta />
    </Shell>
  );
}
