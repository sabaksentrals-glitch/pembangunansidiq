import { createFileRoute } from "@tanstack/react-router";
import { StorePage } from "@/components/eproyek/master-pages";

export const Route = createFileRoute("/store")({
  component: StorePage,
  head: () => ({ meta: [{ title: "Data Toko | eProyek" }] }),
});
