import { Outlet, createFileRoute } from "@tanstack/react-router";

/** Layout for /industries and /industries/$slug — child routes render via Outlet. */
export const Route = createFileRoute("/industries")({
  component: IndustriesLayout,
});

function IndustriesLayout() {
  return <Outlet />;
}
