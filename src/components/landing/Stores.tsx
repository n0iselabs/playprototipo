import { ArrowUpRight, MapPin } from "lucide-react";

import centro from "@/assets/photos/entrada-centro.webp";
import niwa from "@/assets/photos/fachada-vila-niwa.webp";
import niwaGames from "@/assets/photos/games-vila-niwa.webp";
import { CENTRO_ROUTE_URL, VILA_NIWA_MESSAGE } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Stores() {
  return (
    <section
      id="lojas"
      className="on-dark tex-circuit relative overflow-hidden scroll-mt-28 bg-panel section-pad text-paper"
    >
      <div className="site-container relative">
        <h2 data-anim="clip" className="section-title">
          Prefere ver de perto?
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded bg-paper/15 md:grid-cols-2">
          <article data-anim="left" className="flex flex-col bg-panel p-6 sm:p-9">
            <img
              src={centro}
              alt="Entrada da loja PLAY no Centro, com o salão visto pela porta de vidro"
              className="photo-hover mb-7 h-72 w-full rounded object-cover object-top"
              width={566}
              height={510}
              loading="lazy"
            />
            <MapPin aria-hidden="true" className="size-7" />
            <h3 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.035em]">
              Loja Centro
            </h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Rua Prefeito Cido Franco, 87, dentro do estacionamento do Supermercado Lourencine.
              Segunda a sábado, 9h às 20h.
            </p>
            <a
              href={CENTRO_ROUTE_URL}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex min-h-12 btn-cut w-fit items-center gap-2 self-start bg-paper px-6 py-3 font-display text-sm font-extrabold text-night transition-colors hover:bg-paper/85"
            >
              Traçar rota
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </article>

          <article data-anim="right" className="flex flex-col bg-panel p-6 sm:p-9">
            <div className="mb-7 grid h-72 grid-cols-2 gap-2">
              <img
                src={niwa}
                alt="Fachada da loja PLAY na Vila Niwa"
                className="h-72 w-full rounded object-cover"
                width={382}
                height={510}
                loading="lazy"
              />
              <img
                src={niwaGames}
                alt="Prateleiras com consoles e acessórios na loja Vila Niwa"
                className="h-72 w-full rounded object-cover object-top"
                width={382}
                height={510}
                loading="lazy"
              />
            </div>
            <MapPin aria-hidden="true" className="size-7" />
            <h3 className="mt-7 font-display text-3xl font-extrabold tracking-[-0.035em]">
              Loja Vila Niwa
            </h3>
            <p className="mt-4 text-base leading-relaxed text-paper/70">
              Também em Rio Grande da Serra.
            </p>
            <WhatsAppButton message={VILA_NIWA_MESSAGE} className="mt-8 w-fit self-start">
              Pedir endereço e horário
            </WhatsAppButton>
          </article>
        </div>
      </div>
    </section>
  );
}
