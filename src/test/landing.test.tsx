import { describe, expect, it } from "vitest";

import { phones } from "@/data/phones";
import { GENERAL_WHATSAPP_MESSAGE, whatsappUrl } from "@/data/play";
import { slides } from "@/data/slides";

describe("Conteúdo do site", () => {
  it("usa o número e a mensagem geral informados no briefing", () => {
    expect(whatsappUrl(GENERAL_WHATSAPP_MESSAGE)).toBe(
      "https://wa.me/5511960799787?text=Oi%2C%20PLAY!%20Vim%20pelo%20site%20e%20quero%20fazer%20uma%20consulta.",
    );
  });

  it("tem os três slides pedidos e páginas de aparelho com endereço único", () => {
    expect(slides.map((slide) => slide.id)).toEqual(["celulares", "assistencia", "entrega"]);
    expect(new Set(phones.map((phone) => phone.id)).size).toBe(phones.length);
  });
});
