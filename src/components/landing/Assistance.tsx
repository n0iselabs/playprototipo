import type { CSSProperties } from "react";
import bancada from "@/assets/photos/bancada-assistencia.webp";

import { messages } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function Assistance() {
  return (
    <section
      id="assistencia"
      className="relative overflow-hidden scroll-mt-28 bg-night section-pad text-paper"
    >
      <div className="site-container relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div
          data-anim="left"
          className="scan relative w-full max-w-[382px] overflow-hidden rounded lg:col-span-4"
        >
          <img
            src={bancada}
            alt="Bancada de assistência técnica da PLAY, com microscópio e ferramentas"
            className="aspect-[4/5] w-full rounded object-cover"
            width={382}
            height={510}
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 data-anim="clip" className="section-title">
            Celular ou PC com defeito?
          </h2>
          <p data-anim="up" className="body-large mt-6 max-w-xl text-paper/70">
            A PLAY faz assistência técnica de celulares e computadores. Conte o modelo e o que
            aconteceu antes de levar.
          </p>
          <div data-anim="up" style={{ "--d": "180ms" } as CSSProperties}>
            <WhatsAppButton message={messages.conserto} className="mt-7">
              Explicar o defeito
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
