import { createFileRoute } from "@tanstack/react-router";
import { ChatPage } from "@/components/eproyek/home-pages";

export const Route = createFileRoute("/chat")({
  component: ChatPage,
  head: () => ({ meta: [{ title: "Chat AI | eProyek" }] }),
});
