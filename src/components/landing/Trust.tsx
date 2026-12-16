import { ArrowUpRight, Instagram, MapPin, ShieldCheck } from "lucide-react";

import { GOOGLE_REVIEWS_URL, INSTAGRAM_URL } from "@/data/play";

export function Trust() {
  return (
    <section className="bg-surface section-pad text-ink" aria-labelledby="confianca-title">
      <div className="site-container grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="brand-frame lg:col-span-5">
          <div className="rounded bg-surface p-7 sm:p-10">
            <p className="font-display text-[clamp(6rem,14vw,11rem)] font-extrabold leading-none tracking-[-0.08em]">
              5,0
            </p>
            <p className="mt-5 font-display text-lg font-extrabold">193 avaliações no Google · loja Centro</p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="group mt-5 inline-flex min-h-12 items-center gap-2 font-bold underline underline-offset-4"
            >
              Ler as avaliações no Google
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="confianca-title" className="section-title">
            Comprando de longe? Confira antes.
          </h2>
          <div className="mt-9 border-t border-ink/15">
            <a href="#lojas" className="flex min-h-[72px] items-center gap-4 border-b border-ink/15 py-4 font-bold">
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
              Duas lojas físicas
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[72px] items-center gap-4 border-b border-ink/15 py-4 font-bold"
            >
              <Instagram aria-hidden="true" className="size-5 shrink-0" />
              Instagram da loja
              <ArrowUpRight aria-hidden="true" className="ml-auto size-5" />
            </a>
            <div className="flex min-h-[72px] items-center gap-4 border-b border-ink/15 py-4 font-bold">
              <ShieldCheck aria-hidden="true" className="size-5 shrink-0" />
              Condições de garantia antes de fechar
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
