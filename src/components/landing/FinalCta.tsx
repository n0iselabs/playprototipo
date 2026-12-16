import { GENERAL_WHATSAPP_MESSAGE } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCta() {
  return (
    <section className="bg-cta section-pad text-ink">
      <div className="site-container grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 className="section-title">Já sabe o que quer jogar?</h2>
          <p className="mt-5 text-xl font-semibold">Mande o nome do jogo, console ou celular.</p>
        </div>
        <WhatsAppButton message={GENERAL_WHATSAPP_MESSAGE} className="w-full lg:col-span-4 lg:w-auto lg:justify-self-end">
          Chamar no WhatsApp
        </WhatsAppButton>
      </div>
    </section>
  );
}
