import { createFileRoute } from "@tanstack/react-router";
import { ItemPage } from "@/components/eproyek/master-pages";

export const Route = createFileRoute("/item")({
  component: ItemPage,
  head: () => ({ meta: [{ title: "Data Barang | eProyek" }] }),
});
