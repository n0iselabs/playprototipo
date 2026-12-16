import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram } from "lucide-react";

import { INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/data/play";

import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="on-dark bg-night pb-24 pt-14 text-paper md:pb-14">
      <div className="site-container">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div data-anim="up" className="lg:col-span-5">
            <Link to="/" aria-label="Voltar ao início" className="inline-block">
              <Logo className="w-[180px]" />
            </Link>
            <p className="mt-5 text-paper/65">Rio Grande da Serra, SP</p>
          </div>
          <div className="flex flex-col items-start gap-2 lg:col-span-3">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex min-h-12 items-center font-display text-xl font-extrabold"
            >
              (11) 96079-9787
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 text-sm text-paper/75 hover:text-paper"
            >
              <Instagram aria-hidden="true" className="size-5" />
              Instagram @playequipamentoseletronicos
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-paper/55 lg:col-span-4">
            Proposta de site elaborada pela Noise Labs. Ainda não é o site oficial da loja.
          </p>
        </div>
      </div>
    </footer>
  );
}
