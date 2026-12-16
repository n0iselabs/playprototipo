import { createFileRoute } from "@tanstack/react-router";

import { AreaPage } from "@/components/landing/AreaPage";

export const Route = createFileRoute("/celulares")({
  head: () => ({
    meta: [
      { title: "Celulares: venda e assistência | PLAY" },
      { name: "description", content: "iPhone, Xiaomi e Realme, e assistência técnica na PLAY." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AreaPage slug="celulares" />,
});
