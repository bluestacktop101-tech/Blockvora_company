import { createFileRoute, notFound } from "@tanstack/react-router";

/** Documentation is hidden from the public site. */
export const Route = createFileRoute("/docs")({
  beforeLoad: () => {
    throw notFound();
  },
  component: () => null,
});
