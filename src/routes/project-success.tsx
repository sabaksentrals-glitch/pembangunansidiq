import { createFileRoute } from "@tanstack/react-router";
import { ProjectSuccessPage } from "@/components/eproyek/project-pages";

export const Route = createFileRoute("/project-success")({
  component: ProjectSuccessPage,
  head: () => ({ meta: [{ title: "Data Project Selesai | eProyek" }] }),
});
