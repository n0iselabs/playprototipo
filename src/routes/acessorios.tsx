import { createFileRoute } from "@tanstack/react-router";

import { AreaPage } from "@/components/landing/AreaPage";

export const Route = createFileRoute("/acessorios")({
  head: () => ({
    meta: [
      { title: "Acessórios para celular | PLAY" },
      {
        name: "description",
        content: "Capinhas, películas, carregadores, cabos, fones e smartwatches.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AreaPage slug="acessorios" />,
});
