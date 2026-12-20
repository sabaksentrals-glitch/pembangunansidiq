import { createFileRoute } from "@tanstack/react-router";
import { MembersPage } from "@/components/eproyek/master-pages";

export const Route = createFileRoute("/members")({
  component: MembersPage,
  head: () => ({ meta: [{ title: "Data Anggota | eProyek" }] }),
});
