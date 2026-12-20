import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { ProjectDetailPage } from "@/components/eproyek/project-detail";
import { WalletActPage, WalletDetailPage } from "@/components/eproyek/wallet-pages";

function SpecialPage() {
  const path = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) });
  const head = path.split("&")[0];
  if (head.endsWith("/wallet-act")) return <WalletActPage />;
  if (head.endsWith("/project-details")) return <ProjectDetailPage />;
  if (head.endsWith("/wallet")) return <WalletDetailPage />;
  return <div className="panel">Halaman tidak ditemukan.</div>;
}

export const Route = createFileRoute("/$")({
  component: SpecialPage,
});
