import { createFileRoute } from "@tanstack/react-router";
import { ReportPage } from "@/components/eproyek/config-pages";

export const Route = createFileRoute("/report")({
  component: ReportPage,
  head: () => ({ meta: [{ title: "Laporan | eProyek" }] }),
});
