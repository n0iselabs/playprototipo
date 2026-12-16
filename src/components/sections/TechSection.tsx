import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { sectionImage } from "@/data/section-images";
import { messages, whatsappUrl } from "@/data/play";

const rows = [
  {
    name: "Computadores",
    note: "Diga para que vai usar.",
    message: "Oi, PLAY! Procuro um computador para: ",
  },
  {
    name: "Câmeras de segurança",
    note: "Conte o que quer monitorar.",
    message: "Oi, PLAY! Quero saber sobre câmeras: ",
  },
  {
    name: "Conserto de PC e notebook",
    note: "Mande o modelo e o defeito.",
    message: messages.conserto,
  },
];

/* Informática: imagem sangrando até a borda e lista em formato de ficha de atendimento. */
export function TechSection() {
  const image = sectionImage("eletronicos");

  return (
    <section id="eletronicos" className="on-dark tex-circuit scroll-mt-28 bg-night text-paper">
      <div className="grid lg:grid-cols-2">
        <div className="on-dark relative min-h-[340px] lg:min-h-[680px]">
          {image && (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[70%_center]"
            />
          )}
          <div aria-hidden="true" className="viewfinder absolute inset-6" />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16">
          <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            Informática e eletrônicos.
          </h2>
          <ul className="mt-10 border-t border-paper/15">
            {rows.map((row) => (
              <li key={row.name} className="border-b border-paper/15">
                <a
                  href={whatsappUrl(row.message)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-24 items-center justify-between gap-6 py-4 transition-colors hover:text-brand-aqua"
                >
                  <span>
                    <span className="block font-display text-2xl font-extrabold sm:text-3xl">
                      {row.name}
                    </span>
                    <span className="mt-1 block text-sm text-paper/60">{row.note}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/eletronicos"
            className="mt-8 inline-flex min-h-11 w-fit items-center gap-1.5 font-extrabold underline underline-offset-4"
          >
            Ver informática e eletrônicos
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
