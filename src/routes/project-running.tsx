import { createFileRoute } from "@tanstack/react-router";
import { ProjectRunningPage } from "@/components/eproyek/project-pages";

export const Route = createFileRoute("/project-running")({
  component: ProjectRunningPage,
  head: () => ({ meta: [{ title: "Data Project Berjalan | eProyek" }] }),
});
