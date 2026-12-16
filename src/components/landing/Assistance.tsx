import { Wrench } from "lucide-react";

import { heroOptions } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Assistance() {
  return (
    <section id="assistencia" className="on-dark scroll-mt-28 bg-night section-pad text-paper">
      <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Wrench aria-hidden="true" className="mb-8 size-10 text-brand-aqua" strokeWidth={1.6} />
          <h2 className="section-title max-w-[720px]">Celular ou PC com defeito?</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="body-large text-paper/70">
            A PLAY faz assistência técnica de celulares e computadores. Conte o modelo e o que aconteceu antes de levar.
          </p>
          <WhatsAppButton message={heroOptions[4].message} className="mt-7">
            Explicar o defeito
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
