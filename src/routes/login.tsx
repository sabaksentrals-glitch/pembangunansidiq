import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/components/eproyek/home-pages";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Sign In | eProyek" }] }),
});
