import { createFileRoute } from "@tanstack/react-router";

import { Assistance } from "@/components/landing/Assistance";
import { Delivery } from "@/components/landing/Delivery";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { Games } from "@/components/landing/Games";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { MobileCta } from "@/components/landing/MobileCta";
import { Phones } from "@/components/landing/Phones";
import { Stores } from "@/components/landing/Stores";
import { Trust } from "@/components/landing/Trust";

const title = "PLAY Equipamentos Eletrônicos | PS5, jogos e celulares";
const description = "PS5, jogos, celulares e assistência técnica. Lojas em Rio Grande da Serra com entrega no ABC.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Games />
        <Phones />
        <Assistance />
        <Trust />
        <Delivery />
        <Stores />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
