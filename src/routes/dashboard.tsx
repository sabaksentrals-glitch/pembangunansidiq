import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/eproyek/home-pages";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({ meta: [{ title: "Dashboard | eProyek" }] }),
});
