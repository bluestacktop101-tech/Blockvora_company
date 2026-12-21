import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/docs/$id")({
  beforeLoad: () => {
    throw notFound();
  },
  component: () => null,
});
