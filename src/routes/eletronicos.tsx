import { createFileRoute } from "@tanstack/react-router";

import { AreaPage } from "@/components/landing/AreaPage";

export const Route = createFileRoute("/eletronicos")({
  head: () => ({
    meta: [
      { title: "Eletrônicos e informática | PLAY" },
      { name: "description", content: "Computadores, câmeras de segurança e assistência para PC." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AreaPage slug="eletronicos" />,
});
