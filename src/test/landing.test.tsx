import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "@/components/landing/Hero";
import { GENERAL_WHATSAPP_MESSAGE, heroOptions, whatsappUrl } from "@/data/play";

describe("WhatsApp da landing page", () => {
  it("usa o número e a mensagem geral informados no briefing", () => {
    expect(whatsappUrl(GENERAL_WHATSAPP_MESSAGE)).toBe(
      "https://wa.me/5511960799787?text=Oi%2C%20PLAY!%20Vim%20pelo%20site%20e%20quero%20fazer%20uma%20consulta.",
    );
  });

  it("começa com PS5 e troca a mensagem ao selecionar Conserto", () => {
    render(<Hero />);

    const whatsappLink = screen.getByRole("link", { name: "Chamar no WhatsApp" });
    expect(screen.getByRole("button", { name: "PS5" })).toHaveAttribute("aria-pressed", "true");
    expect(whatsappLink).toHaveAttribute("href", whatsappUrl(heroOptions[0].message));

    fireEvent.click(screen.getByRole("button", { name: "Conserto" }));

    expect(screen.getByRole("button", { name: "Conserto" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "PS5" })).toHaveAttribute("aria-pressed", "false");
    expect(whatsappLink).toHaveAttribute("href", whatsappUrl(heroOptions[4].message));
  });
});
