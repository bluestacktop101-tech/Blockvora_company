import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/docs/")({
  beforeLoad: () => {
    throw notFound();
  },
  component: () => null,
});
