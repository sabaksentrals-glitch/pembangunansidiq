import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  Boxes,
  ChevronDown,
  FileText,
  FolderKanban,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Maximize,
  Menu,
  MessageCircle,
  MessageSquare,
  Minimize,
  Package,
  Palette,
  Store,
  Sun,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { sessionUser, walletAlive } from "@/lib/eproyek/calc";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import { GlobalModals } from "./modals";
import { ConfirmDialog, Logo, Toasts, useGo } from "./ui";

function parsePath(pathname: string) {
  const raw = decodeURIComponent(pathname);
  if (raw.startsWith("/project-details")) return { back: "/project-running" };
  const act = raw.match(/^\/wallet-act&type=[^&]+&id=([^&]+)/);
  if (act && raw.includes("type=add")) return { back: `/wallet&id=${act[1]}` };
  if (raw.startsWith("/wallet-act")) {
    const txId = new URLSearchParams(raw.split("&").slice(1).join("&")).get("id");
    const tx = useEproyek.getState().walletTxs.find((t) => t.id === txId);
    return { back: tx ? `/wallet&id=${tx.walletId}` : "/dashboard" };
  }
  return null;
}

export function Shell({ children }: { children: ReactNode }) {
  const go = useGo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const data = useEproyek();
  const user = sessionUser(data);
  const prefs = data.prefs;
  const patch = data.patchPrefs;
  const logout = data.logout;
  const [menu, setMenu] = useState<null | "user" | "mega" | "theme">(null);
  const [openProyek, setOpenProyek] = useState(path.includes("project"));
  const [openDompet, setOpenDompet] = useState(path.includes("wallet"));
  const [fly, setFly] = useState<null | "proyek" | "dompet">(null);
  const [fs, setFs] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const decoded = decodeURIComponent(path);
  const back = parsePath(decoded);

  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode: "light" | "dark") => {
      root.dataset.theme = mode;
    };
    if (prefs.theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      apply(mq.matches ? "dark" : "light");
      const fn = () => apply(mq.matches ? "dark" : "light");
      mq.addEventListener("change", fn);
      return () => mq.removeEventListener("change", fn);
    }
    apply(prefs.theme);
  }, [prefs.theme]);

  useEffect(() => {
    document.documentElement.classList.toggle("gray", prefs.gray);
  }, [prefs.gray]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const fn = () => setNarrow(mq.matches);
    fn();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  useEffect(() => {
    const fn = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", fn);
    return () => document.removeEventListener("fullscreenchange", fn);
  }, []);

  const compact = narrow || prefs.sidebarCollapsed;
  const wallets = walletAlive(data);
  const active = (href: string) => decoded === href || decoded.startsWith(href + "/") || (href !== "/dashboard" && decoded.startsWith(href));

  function NavLink({ href, icon, children }: { href: string; icon: ReactNode; children: string }) {
    return (
      <button type="button" className={`nav-link${active(href) ? " active" : ""}`} onClick={() => go(href)}>
        {icon}
        <span className="nav-label">{children}</span>
      </button>
    );
  }

  return (
    <div className="shell">
      <aside className={`sidebar${compact ? " compact" : ""}`}>
        <button type="button" className="brand" onClick={() => go("/dashboard")} style={{ width: "100%", background: "transparent", color: "inherit" }}>
          <Logo word={!compact} />
        </button>
        <div className="side-scroll">
          <div className="group-label">NAVIGATION</div>
          <NavLink href="/dashboard" icon={<LayoutDashboard size={18} />}>
            Dashboard
          </NavLink>

          <div className="group-label">LAYANAN</div>
          <div className={`nav-parent${fly === "proyek" ? " open" : ""}`}>
            <button
              type="button"
              className={`nav-btn${decoded.includes("project") ? " active" : ""}`}
              onClick={() => (compact ? setFly(fly === "proyek" ? null : "proyek") : setOpenProyek((v) => !v))}
            >
              <FolderKanban size={18} />
              <span className="nav-label">Proyek</span>
              <ChevronDown className="chev" size={16} />
            </button>
            {openProyek && !compact ? (
              <div className="submenu">
                <button type="button" className="sub-link" onClick={() => useUi.getState().openProjectAdd()}>
                  Project Baru
                </button>
                <button type="button" className={`sub-link${active("/project-running") ? " active" : ""}`} onClick={() => go("/project-running")}>
                  Project Berjalan
                </button>
                <button type="button" className={`sub-link${active("/project-success") ? " active" : ""}`} onClick={() => go("/project-success")}>
                  Project Selesai
                </button>
              </div>
            ) : null}
            <div className="flyout">
              <button type="button" className="sub-link" onClick={() => useUi.getState().openProjectAdd()}>
                Project Baru
              </button>
              <button type="button" className="sub-link" onClick={() => go("/project-running")}>
                Project Berjalan
              </button>
              <button type="button" className="sub-link" onClick={() => go("/project-success")}>
                Project Selesai
              </button>
            </div>
          </div>
          <NavLink href="/chat" icon={<MessageSquare size={18} />}>
            Chat AI
          </NavLink>
          <NavLink href="/report" icon={<FileText size={18} />}>
            Laporan
          </NavLink>
          <div className={`nav-parent${fly === "dompet" ? " open" : ""}`}>
            <button
              type="button"
              className={`nav-btn${decoded.includes("wallet") ? " active" : ""}`}
              onClick={() => (compact ? setFly(fly === "dompet" ? null : "dompet") : setOpenDompet((v) => !v))}
            >
              <Wallet size={18} />
              <span className="nav-label">Dompet</span>
              <ChevronDown className="chev" size={16} />
            </button>
            {openDompet && !compact ? (
              <div className="submenu">
                <button type="button" className="sub-btn purple" onClick={() => useUi.getState().setWalletAdd(true)}>
                  Tambah Dompet
                </button>
                <button type="button" className="sub-btn cyan" onClick={() => useUi.getState().setWalletSort(true)}>
                  Urutkan Dompet
                </button>
                <button type="button" className="sub-btn green" onClick={() => go("/wallet-statistic")}>
                  Statistik Dompet
                </button>
                {wallets.map((w) => (
                  <button key={w.id} type="button" className={`wallet-link${decoded === `/wallet&id=${w.id}` ? " active" : ""}`} onClick={() => go(`/wallet&id=${w.id}`)}>
                    {w.name}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="flyout">
              <button type="button" className="sub-btn purple" onClick={() => useUi.getState().setWalletAdd(true)}>
                Tambah Dompet
              </button>
              <button type="button" className="sub-btn cyan" onClick={() => useUi.getState().setWalletSort(true)}>
                Urutkan Dompet
              </button>
              <button type="button" className="sub-btn green" onClick={() => go("/wallet-statistic")}>
                Statistik Dompet
              </button>
              {wallets.map((w) => (
                <button key={w.id} type="button" className="wallet-link" onClick={() => go(`/wallet&id=${w.id}`)}>
                  {w.name}
                </button>
              ))}
            </div>
          </div>

          <div className="group-label">MASTER DATA</div>
          <NavLink href="/inventory" icon={<Package size={18} />}>
            Inventaris
          </NavLink>
          <NavLink href="/item" icon={<Boxes size={18} />}>
            List Barang
          </NavLink>
          <NavLink href="/store" icon={<Store size={18} />}>
            Data Toko
          </NavLink>
          <NavLink href="/members" icon={<Users size={18} />}>
            Data Anggota
          </NavLink>
          <NavLink href="/users" icon={<UserRound size={18} />}>
            Data User
          </NavLink>

          <div className="group-label">KONFIGURASI</div>
          <NavLink href="/drive-oauth" icon={<HardDrive size={18} />}>
            Google Drive
          </NavLink>
          <NavLink href="/whatsapp-notification" icon={<MessageCircle size={18} />}>
            WhatsApp Notification
          </NavLink>
        </div>
      </aside>
      <div className="main">
        <header className="topbar">
          <button type="button" className="icon-plain" aria-label="Menu" onClick={() => patch({ sidebarCollapsed: !prefs.sidebarCollapsed })}>
            <Menu size={18} />
          </button>
          {back ? (
            <button type="button" className="icon-plain" aria-label="Kembali" onClick={() => go(back.back)}>
              <ArrowLeft size={18} />
            </button>
          ) : null}
          <div className="pop-wrap">
            <button type="button" className="mega-btn" onClick={() => setMenu(menu === "mega" ? null : "mega")}>
              Mega Menu
              <ChevronDown size={14} />
            </button>
            {menu === "mega" ? (
              <div className="menu-pop left">
                <div className="mega-grid">
                  <div>
                    <h4>Dashboard & Project</h4>
                    <button type="button" className="menu-item" onClick={() => { go("/project-running"); setMenu(null); }}>Project Berjalan</button>
                    <button type="button" className="menu-item" onClick={() => { go("/project-success"); setMenu(null); }}>Project Selesai</button>
                    <button type="button" className="menu-item" onClick={() => { go("/report"); setMenu(null); }}>Laporan</button>
                    <button type="button" className="menu-item" onClick={() => { go("/verification"); setMenu(null); }}>Verifikasi</button>
                  </div>
                  <div>
                    <h4>Master Data</h4>
                    <button type="button" className="menu-item" onClick={() => { go("/users"); setMenu(null); }}>Data User</button>
                    <button type="button" className="menu-item" onClick={() => { go("/store"); setMenu(null); }}>Data Toko</button>
                    <button type="button" className="menu-item" onClick={() => { go("/members"); setMenu(null); }}>Data Anggota</button>
                    <button type="button" className="menu-item" onClick={() => { go("/item"); setMenu(null); }}>Data Barang</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <div className="spacer" />
          <div className="top-actions">
            <div className="pop-wrap">
              <button type="button" className="icon-plain" aria-label="Tema" onClick={() => setMenu(menu === "theme" ? null : "theme")}>
                <Sun size={18} />
              </button>
              {menu === "theme" ? (
                <div className="menu-pop right theme-pop">
                  {(["light", "dark", "system"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="menu-item"
                      onClick={() => {
                        patch({ theme: t });
                        setMenu(null);
                      }}
                    >
                      {t === "light" ? "Light" : t === "dark" ? "Dark" : "System"}
                      {prefs.theme === t ? " ✓" : ""}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <button
              type="button"
              className="icon-plain"
              aria-label="Fullscreen"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else void document.documentElement.requestFullscreen().catch(() => undefined);
              }}
            >
              {fs ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
            <button type="button" className="icon-plain" aria-label="Grayscale" onClick={() => patch({ gray: !prefs.gray })}>
              <Palette size={18} />
            </button>
            <div className="pop-wrap">
              <button type="button" className="user-btn" onClick={() => setMenu(menu === "user" ? null : "user")}>
                <span className="avatar">{(user?.username || "?").slice(0, 1).toUpperCase()}</span>
                <span className="user-name">{user?.username}</span>
                <ChevronDown size={14} />
              </button>
              {menu === "user" ? (
                <div className="menu-pop right">
                  <div className="menu-note">Welcome back 👋!</div>
                  <button
                    type="button"
                    className="menu-item"
                    onClick={() => {
                      logout();
                      setMenu(null);
                      go("/login");
                    }}
                  >
                    <LogOut size={16} /> Log Out
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
        <footer className="footer">© 2026 WSCreator. All right reserved</footer>
      </div>
      <GlobalModals />
      <ConfirmDialog />
      <Toasts />
    </div>
  );
}
