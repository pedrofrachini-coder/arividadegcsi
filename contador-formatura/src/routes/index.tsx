import { createFileRoute } from "@tanstack/react-router";

import { Countdown } from "@/components/Countdown";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Contador Formatura — contagem regressiva para o fim do semestre" },
      {
        name: "description",
        content: "Relógio digital que conta dias, horas, minutos e segundos até o fim do semestre.",
      },
      { property: "og:title", content: "Contador Formatura" },
      {
        property: "og:description",
        content: "Relógio digital que conta dias, horas, minutos e segundos até o fim do semestre.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Countdown />;
}
