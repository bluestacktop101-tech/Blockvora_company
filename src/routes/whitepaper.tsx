import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/whitepaper")({
  component: WhitepaperLayout,
});

function WhitepaperLayout() {
  return <Outlet />;
}
