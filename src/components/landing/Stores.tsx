import { ArrowUpRight, MapPin } from "lucide-react";

import { CENTRO_ROUTE_URL, VILA_NIWA_MESSAGE } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Stores() {
  return (
    <section id="lojas" className="scroll-mt-28 bg-surface section-pad text-ink">
      <div className="site-container">
        <h2 className="section-title">Prefere ver de perto?</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded bg-ink/15 md:grid-cols-2">
          <article className="flex flex-col bg-surface p-6 sm:p-9">
            <MapPin aria-hidden="true" className="size-7" />
            <h3 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.035em]">Loja Centro</h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70">
              Rua Prefeito Cido Franco, 87, dentro do estacionamento do Supermercado Lourencine. Segunda a sábado, 9h às 20h.
            </p>
            <a
              href={CENTRO_ROUTE_URL}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex min-h-12 w-fit items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-bold text-paper transition-colors hover:bg-ink/85"
            >
              Traçar rota
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </article>

          <article className="flex flex-col bg-surface p-6 sm:p-9">
            <MapPin aria-hidden="true" className="size-7" />
            <h3 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.035em]">Loja Vila Niwa</h3>
            <p className="mt-4 text-base leading-relaxed text-ink/70">Também em Rio Grande da Serra.</p>
            <WhatsAppButton message={VILA_NIWA_MESSAGE} className="mt-8 w-fit self-start">
              Pedir endereço e horário
            </WhatsAppButton>
          </article>
        </div>
      </div>
    </section>
  );
}
