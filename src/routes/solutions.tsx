import { Outlet, createFileRoute } from "@tanstack/react-router";

/** Layout for /solutions and /solutions/$slug — child routes render via Outlet. */
export const Route = createFileRoute("/solutions")({
  component: SolutionsLayout,
});

function SolutionsLayout() {
  return <Outlet />;
}
