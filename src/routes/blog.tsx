import { Outlet, createFileRoute } from "@tanstack/react-router";

/** Layout for /blog and /blog/$slug — child routes render via Outlet. */
export const Route = createFileRoute("/blog")({
  component: BlogLayout,
});

function BlogLayout() {
  return <Outlet />;
}
