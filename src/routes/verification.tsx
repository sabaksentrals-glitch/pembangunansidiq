import { createFileRoute } from "@tanstack/react-router";
import { VerificationPage } from "@/components/eproyek/config-pages";

export const Route = createFileRoute("/verification")({
  component: VerificationPage,
  head: () => ({ meta: [{ title: "Verifikasi | eProyek" }] }),
});
