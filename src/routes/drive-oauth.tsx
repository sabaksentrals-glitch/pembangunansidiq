import { createFileRoute } from "@tanstack/react-router";
import { DrivePage } from "@/components/eproyek/config-pages";

export const Route = createFileRoute("/drive-oauth")({
  component: DrivePage,
  head: () => ({ meta: [{ title: "Google Drive | eProyek" }] }),
});
