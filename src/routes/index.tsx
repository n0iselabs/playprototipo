import { createFileRoute } from "@tanstack/react-router";

import { Areas } from "@/components/landing/Areas";
import { Delivery } from "@/components/landing/Delivery";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { PhoneShowcase } from "@/components/landing/PhoneShowcase";
import { Reviews } from "@/components/landing/Reviews";
import { Shell } from "@/components/landing/Shell";
import { Stores } from "@/components/landing/Stores";

const title = "PLAY Equipamentos Eletrônicos | Apple, Xiaomi, games e assistência";
const description =
  "Apple, Xiaomi, games e assistência técnica. Lojas em Rio Grande da Serra com entrega no ABC.";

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
    <Shell>
      <Hero />
      <PhoneShowcase />
      <Areas />
      <Reviews />
      <Delivery />
      <Stores />
      <Faq />
      <FinalCta />
    </Shell>
  );
}
