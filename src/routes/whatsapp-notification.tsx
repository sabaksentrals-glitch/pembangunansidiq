import { createFileRoute } from "@tanstack/react-router";
import { WhatsappPage } from "@/components/eproyek/config-pages";

export const Route = createFileRoute("/whatsapp-notification")({
  component: WhatsappPage,
  head: () => ({ meta: [{ title: "WhatsApp Notification | eProyek" }] }),
});
