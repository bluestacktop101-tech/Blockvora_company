import { Outlet, createFileRoute } from "@tanstack/react-router";

/** Layout for /case-studies and /case-studies/$slug — child routes render via Outlet. */
export const Route = createFileRoute("/case-studies")({
  component: CaseStudiesLayout,
});

function CaseStudiesLayout() {
  return <Outlet />;
}
