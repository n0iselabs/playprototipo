import { GENERAL_WHATSAPP_MESSAGE } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCta() {
  return (
    <section className="on-dark tex-symbols bg-night section-pad text-paper">
      <div className="site-container grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 data-anim="clip" className="section-title max-w-3xl">
            Já sabe o que quer jogar?
          </h2>
          <p data-anim="up" className="mt-5 text-xl font-semibold">
            Mande o nome do jogo, console ou celular.
          </p>
        </div>
        <div data-anim="pop" className="lg:col-span-4 lg:justify-self-end">
          <WhatsAppButton message={GENERAL_WHATSAPP_MESSAGE} className="w-full lg:w-auto">
            Chamar no WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
