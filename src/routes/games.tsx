import { createFileRoute } from "@tanstack/react-router";

import { AreaPage } from "@/components/landing/AreaPage";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games: consoles e jogos | PLAY" },
      { name: "description", content: "PS5, consoles, controles e jogos na PLAY." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <AreaPage slug="games" />,
});
