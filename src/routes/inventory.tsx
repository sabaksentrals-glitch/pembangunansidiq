import { createFileRoute } from "@tanstack/react-router";
import { InventoryPage } from "@/components/eproyek/master-pages";

export const Route = createFileRoute("/inventory")({
  component: InventoryPage,
  head: () => ({ meta: [{ title: "Data Inventaris | eProyek" }] }),
});
