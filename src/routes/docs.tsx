import { Outlet, createFileRoute } from "@tanstack/react-router";

/** Layout for /docs and /docs/$id — child routes render via Outlet. */
export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  return <Outlet />;
}
