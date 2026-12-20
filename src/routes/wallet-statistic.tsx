import { createFileRoute } from "@tanstack/react-router";
import { WalletStatisticPage } from "@/components/eproyek/wallet-pages";

export const Route = createFileRoute("/wallet-statistic")({
  component: WalletStatisticPage,
  head: () => ({ meta: [{ title: "Statistik Dompet | eProyek" }] }),
});
