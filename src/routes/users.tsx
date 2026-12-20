import { createFileRoute } from "@tanstack/react-router";
import { UsersPage } from "@/components/eproyek/master-pages";

export const Route = createFileRoute("/users")({
  component: UsersPage,
  head: () => ({ meta: [{ title: "Data Users | eProyek" }] }),
});
