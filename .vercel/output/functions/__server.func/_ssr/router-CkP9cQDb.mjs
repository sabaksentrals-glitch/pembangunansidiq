import { i as __toESM } from "../_runtime.mjs";
import { _ as lazyRouteComponent, b as useRouter, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, q as require_react, v as createFileRoute, x as require_jsx_runtime, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ChevronRight, D as Maximize, E as Menu, I as HardDrive, L as GripVertical, Q as ChevronsLeft, S as Minimize, T as MessageCircle, U as FileText, Z as ChevronsRight, a as UserRound, b as Palette, ct as ArrowLeft, et as ChevronLeft, i as User, j as LayoutDashboard, k as LogOut, l as Sun, n as Wallet, ot as Boxes, p as Search, r as Users, s as TriangleAlert, tt as ChevronDown, u as Store, w as MessageSquare, x as Package, z as FolderKanban } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CkP9cQDb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function alive(rows) {
	return rows.filter((r) => !r.deletedAt);
}
function userById(d, id) {
	return d.users.find((u) => u.id === id);
}
function memberById(d, id) {
	return d.members.find((m) => m.id === id);
}
function projectById(d, id) {
	return d.projects.find((p) => p.id === id);
}
function shopById(d, id) {
	return d.shops.find((s) => s.id === id);
}
function goodsById(d, id) {
	return d.goods.find((g) => g.id === id);
}
function userName(d, id) {
	return userById(d, id)?.username ?? "-";
}
function projectName(d, id) {
	return projectById(d, id)?.name ?? "-";
}
function shopName(d, id) {
	return shopById(d, id)?.name ?? "-";
}
function purchaseTotal(p) {
	return p.price * p.qty;
}
function otherTotal(c) {
	return c.cost * c.qty;
}
function otTotal(o) {
	return o.price * o.qty;
}
function projectPurchases(d, projectId) {
	return alive(d.purchases).filter((p) => p.projectId === projectId);
}
function projectPayroll(d, projectId) {
	return alive(d.payrolls).filter((p) => p.projectId === projectId);
}
function projectCosts(d, projectId) {
	return alive(d.otherCosts).filter((p) => p.projectId === projectId);
}
function projectAttendance(d, projectId) {
	return alive(d.attendances).filter((p) => p.projectId === projectId);
}
function projectOvertime(d, projectId) {
	return alive(d.overtimes).filter((p) => p.projectId === projectId);
}
function projectAssignments(d, projectId) {
	return alive(d.assignments).filter((a) => a.projectId === projectId).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
function spendOf(d, projectId) {
	const barang = projectPurchases(d, projectId).reduce((s, p) => s + purchaseTotal(p), 0);
	const pengeluaran = projectPayroll(d, projectId).filter((p) => p.kind === "Gaji").reduce((s, p) => s + p.amount, 0);
	const absensi = projectAttendance(d, projectId).reduce((s, p) => s + p.totalGaji, 0);
	const biaya = projectCosts(d, projectId).reduce((s, p) => s + otherTotal(p), 0);
	const overtime = projectOvertime(d, projectId).reduce((s, p) => s + otTotal(p), 0);
	return {
		barang,
		pengeluaran,
		absensi,
		biaya,
		overtime,
		total: barang + pengeluaran + absensi + biaya + overtime
	};
}
function projectSaldo(d, projectId) {
	const p = projectById(d, projectId);
	if (!p) return 0;
	return p.budget - spendOf(d, projectId).total;
}
function gajiSummary(rows) {
	const gaji = rows.filter((r) => r.kind === "Gaji").reduce((s, r) => s + r.amount, 0);
	const hutang = rows.filter((r) => r.kind === "Hutang").reduce((s, r) => s + r.amount, 0);
	return {
		gaji,
		hutang,
		selisih: gaji - hutang
	};
}
function walletAlive(d) {
	return alive(d.wallets).sort((a, b) => a.order - b.order || a.id - b.id);
}
function walletTx(d, walletId) {
	return alive(d.walletTxs).filter((t) => t.walletId === walletId);
}
function txIncome(t) {
	return t.kind === "in" ? t.income : 0;
}
function txExpense(t) {
	return t.kind === "out" ? t.expense : 0;
}
function sumTx(rows) {
	const pemasukan = rows.reduce((s, t) => s + txIncome(t), 0);
	const pengeluaran = rows.reduce((s, t) => s + txExpense(t), 0);
	return {
		pemasukan,
		pengeluaran,
		keuntungan: pemasukan - pengeluaran
	};
}
function verifyCount(d) {
	const a = alive(d.assignments).filter((x) => x.pendingVerify).length;
	const g = alive(d.goods).filter((x) => x.pendingVerify).length;
	const p = alive(d.payrolls).filter((x) => x.pendingVerify).length;
	const n = alive(d.notas).filter((x) => x.pendingVerify).length;
	const t = alive(d.attendances).filter((x) => x.pendingVerify).length;
	return {
		karyawan: a,
		barang: g,
		gaji: p,
		nota: n,
		absensi: t,
		total: a + g + p + n + t
	};
}
function runningProjects(d) {
	return alive(d.projects).filter((p) => p.status === "running");
}
function doneProjects(d) {
	return alive(d.projects).filter((p) => p.status === "done");
}
function assignmentLabel(d, a) {
	const m = memberById(d, a.memberId);
	return m ? `${m.name} - ${m.address}` : a.id;
}
function latestPrices(g, n = 3) {
	return [...g.history].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
}
function sessionUser(d) {
	return d.users.find((u) => u.id === d.sessionUserId && !u.deletedAt) ?? null;
}
function roleLabel(role) {
	return role === "admin" ? "Admin" : "Staff";
}
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function todayISO(d = /* @__PURE__ */ new Date()) {
	const z = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function parseDay(iso) {
	return /* @__PURE__ */ new Date(`${iso.slice(0, 10)}T12:00:00`);
}
function fmtDate(iso) {
	if (!iso) return "-";
	const d = parseDay(iso);
	if (Number.isNaN(d.getTime())) return "-";
	return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
function fmtDateTime(iso) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	const z = (n) => String(n).padStart(2, "0");
	return `${z(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}`;
}
function fmtClock(d = /* @__PURE__ */ new Date()) {
	const z = (n) => String(n).padStart(2, "0");
	return `${z(d.getHours())}:${z(d.getMinutes())}`;
}
function rp(n) {
	const v = Math.round(Number.isFinite(n) ? n : 0);
	const abs = Math.abs(v).toLocaleString("id-ID");
	return v < 0 ? `Rp -${abs}` : `Rp ${abs}`;
}
function parseMoney(s) {
	const digits = s.replace(/[^\d]/g, "");
	return digits ? Number(digits) : 0;
}
function dayDiff(from, to) {
	const ms = parseDay(to).getTime() - parseDay(from).getTime();
	return Math.round(ms / 864e5);
}
function uid(prefix = "") {
	return prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3);
}
function inRange(date, from, to) {
	const d = date.slice(0, 10);
	if (from && d < from) return false;
	if (to && d > to) return false;
	return true;
}
function downloadBlob(filename, blob) {
	const a = document.createElement("a");
	const url = URL.createObjectURL(blob);
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function downloadCsv(filename, rows) {
	const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, "\"\"")}"`).join(",")).join("\r\n");
	downloadBlob(filename, new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
}
function pdfEscape(s) {
	return s.replace(/[^\x20-\x7E]/g, " ").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function downloadPdf(filename, title, lines) {
	const clean = [
		title,
		"",
		...lines
	].slice(0, 48).map(pdfEscape);
	let y = 800;
	const cmds = ["BT", "/F1 11 Tf"];
	for (const line of clean) {
		cmds.push(`1 0 0 1 48 ${y} Tm (${line.slice(0, 110)}) Tj`);
		y -= 16;
		if (y < 48) break;
	}
	cmds.push("ET");
	const stream = cmds.join("\n");
	const objects = [
		"<< /Type /Catalog /Pages 2 0 R >>",
		"<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
		"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
		`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
		"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
	];
	let pdf = "%PDF-1.4\n";
	const offsets = [0];
	objects.forEach((body, i) => {
		offsets.push(pdf.length);
		pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
	});
	const xref = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n`;
	pdf += "0000000000 65535 f \n";
	for (let i = 1; i < offsets.length; i++) pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
	pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
	downloadBlob(filename, new Blob([pdf], { type: "application/pdf" }));
}
function readImageFile(file, max = 720) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Gagal membaca file"));
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				const scale = Math.min(1, max / Math.max(img.width, img.height));
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(1, Math.round(img.width * scale));
				canvas.height = Math.max(1, Math.round(img.height * scale));
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(String(reader.result));
					return;
				}
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				resolve(canvas.toDataURL("image/jpeg", .72));
			};
			img.onerror = () => reject(/* @__PURE__ */ new Error("Gambar tidak valid"));
			img.src = String(reader.result);
		};
		reader.readAsDataURL(file);
	});
}
function notaSvg(title, lines) {
	const esc = (s) => s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
	const body = lines.map((l, i) => `<text x="28" y="${92 + i * 26}" font-size="15" fill="#243042" font-family="Poppins,sans-serif">${esc(l)}</text>`).join("");
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560"><rect width="100%" height="100%" fill="#efe8d8"/><rect x="16" y="16" width="388" height="528" rx="6" fill="#fffef9" stroke="#d9d0be"/><text x="28" y="52" font-size="20" font-weight="700" fill="#1c2430" font-family="Poppins,sans-serif">${esc(title)}</text><text x="28" y="74" font-size="12" fill="#7a7366" font-family="Poppins,sans-serif">NOTA PEMBELIAN</text>${body}</svg>`;
	return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
function mulberry32(seed) {
	let a = seed;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function addDays(iso, days) {
	const d = /* @__PURE__ */ new Date(`${iso}T12:00:00Z`);
	d.setUTCDate(d.getUTCDate() + days);
	return d.toISOString().slice(0, 10);
}
function createSeed() {
	const rng = mulberry32(20261112);
	const ri = (a, b) => a + Math.floor(rng() * (b - a + 1));
	const pick = (arr) => arr[ri(0, arr.length - 1)];
	let seq = 1;
	const id = (p) => `${p}${seq++}`;
	const users = [
		{
			id: "u1",
			username: "Alfikri27",
			phone: "081234567890",
			role: "admin",
			password: "admin123",
			deletedAt: null
		},
		{
			id: "u2",
			username: "admin",
			phone: "081298760011",
			role: "admin",
			password: "admin123",
			deletedAt: null
		},
		{
			id: "u3",
			username: "staff",
			phone: "081377700121",
			role: "staff",
			password: "staff123",
			deletedAt: null
		},
		{
			id: "u4",
			username: "RinaS",
			phone: "081355512345",
			role: "staff",
			password: "staff123",
			deletedAt: null
		},
		{
			id: "u5",
			username: "Bambang",
			phone: "082177788899",
			role: "staff",
			password: "staff123",
			deletedAt: null
		},
		{
			id: "u6",
			username: "SariW",
			phone: "085211100234",
			role: "admin",
			password: "admin123",
			deletedAt: null
		}
	];
	const projects = [
		{
			id: "p-sabak",
			name: "SABAK SENTRAL",
			budget: 675e7,
			startDate: "2024-03-01",
			estDate: "2025-12-31",
			doneDate: null,
			status: "running",
			picUserId: "u1",
			deletedAt: null
		},
		{
			id: "p-sawit",
			name: "PERKEBUNAN SAWIT",
			budget: 125e7,
			startDate: "2025-05-24",
			estDate: "2026-05-24",
			doneDate: null,
			status: "running",
			picUserId: "u2",
			deletedAt: null
		},
		{
			id: "p-ikan",
			name: "PERIKANAN",
			budget: 48e7,
			startDate: "2025-01-18",
			estDate: "2026-02-28",
			doneDate: null,
			status: "running",
			picUserId: "u6",
			deletedAt: null
		},
		{
			id: "p-creative",
			name: "SABAK SENTRAL CREATIVE",
			budget: 75e6,
			startDate: "2026-04-02",
			estDate: "2026-10-02",
			doneDate: null,
			status: "running",
			picUserId: "u3",
			deletedAt: null
		},
		{
			id: "p-gudang",
			name: "GUDANG LOGISTIK",
			budget: 32e7,
			startDate: "2024-06-01",
			estDate: "2024-12-01",
			doneDate: "2025-01-20",
			status: "done",
			picUserId: "u5",
			deletedAt: null
		}
	];
	const members = [
		[
			"Saleh",
			"Jl. Musi Raya 12, Palembang",
			"081234001001"
		],
		[
			"Darmawan",
			"Jl. Veteran 8, Palembang",
			"081234001002"
		],
		[
			"Rahmat Hidayat",
			"Jl. Rajawali 21",
			"081234001003"
		],
		[
			"Siti Aminah",
			"Komplek Sekojo Blok C",
			"081234001004"
		],
		[
			"Agus Salim",
			"Jl. Demang Lebar Daun",
			"081234001005"
		],
		[
			"Wahyu Pratama",
			"Jl. Basuki Rahmat 44",
			"081234001006"
		],
		[
			"Nurhayati",
			"Lorong Sawit 3",
			"081234001007"
		],
		[
			"Eko Saputra",
			"Jl. Kolonel Atmo",
			"081234001008"
		],
		[
			"Fitriani",
			"Perumahan Griya Asri 7",
			"081234001009"
		],
		[
			"Hendro Wijaya",
			"Jl. Soekarno Hatta km 8",
			"081234001010"
		],
		[
			"Iwan Setiawan",
			"Desa Talang Kelapa",
			"081234001011"
		],
		[
			"Jamilah",
			"Jl. Mayor Ruslan 19",
			"081234001012"
		],
		[
			"Karta",
			"Dusun III Sako",
			"081234001013"
		],
		[
			"Lina Marlina",
			"Jl. Angkatan 45",
			"081234001014"
		],
		[
			"Mulyadi",
			"Kampung 26 Ilir",
			"081234001015"
		],
		[
			"Nina Kartika",
			"Jl. Radial",
			"081234001016"
		],
		[
			"Omar Faruq",
			"Jl. Letnan Murod",
			"081234001017"
		],
		[
			"Putri Ayu",
			"Komplek Buana Indah",
			"081234001018"
		],
		[
			"Ridwan Kamilah",
			"Jl. Kapten A Rivai",
			"081234001019"
		],
		[
			"Samsul Bahri",
			"Pasar 16 Ilir",
			"081234001020"
		]
	].map((m, i) => ({
		id: `m${i + 1}`,
		name: m[0],
		address: m[1],
		whatsapp: m[2],
		note: i % 4 === 0 ? "Dari App Absensi" : "",
		projectId: projects[i % 4].id,
		deletedAt: null
	}));
	const shops = [
		[
			"Toko Samsul Bangunan",
			"Jl. Veteran Palembang",
			"Samsul",
			"0711-440221"
		],
		[
			"Toko Mesin Asia Teknik",
			"Jl. Kolonel Atmo",
			"Asia",
			"0711-310445"
		],
		[
			"Pawit Jaya Motor",
			"Jl. Soekarno Hatta",
			"Pawit",
			"081278900111"
		],
		[
			"Toko Bangunan Berkah Jaya",
			"Pasar 16 Ilir",
			"Berkah",
			"0711-556012"
		],
		[
			"Bangsal Kayu Karya Putra",
			"Talang Kelapa",
			"Putra",
			"081366700212"
		],
		[
			"CV Mitra Baja",
			"Kawasan Industri",
			"Mitra",
			"0711-770334"
		],
		[
			"UD Sumber Jaya",
			"Jl. Demang Lebar Daun",
			"Sumber",
			"081299100454"
		],
		[
			"Toko Listrik Harapan",
			"Jl. Radial",
			"Harapan",
			"0711-220198"
		],
		[
			"CV Beton Jaya",
			"Jl. Basuki Rahmat",
			"Beton",
			"081355509090"
		],
		[
			"Mega Pipa",
			"Jl. Mayor Ruslan",
			"Mega",
			"0711-880221"
		],
		[
			"Sentral Semen",
			"Gudang Sukawinatan",
			"Sentral",
			"081277712345"
		],
		[
			"Toko Cat Warna Abadi",
			"Jl. Angkatan 45",
			"Warna",
			"0711-411223"
		],
		[
			"UD Paku dan Kawat",
			"Pasar Cinde",
			"Paku",
			"081366645512"
		],
		[
			"Shopee Material",
			"Gudang online",
			"Admin Toko",
			"081200000014"
		]
	].map((s, i) => ({
		id: `s${i + 1}`,
		name: s[0],
		address: s[1],
		contact: s[2],
		phone: s[3],
		deletedAt: null
	}));
	const catalog = [
		{
			name: "Semen 40 kg",
			uom: "Sak",
			price: 62e3
		},
		{
			name: "Besi 10 mm",
			uom: "Batang",
			price: 78e3
		},
		{
			name: "Besi 12 mm",
			uom: "Batang",
			price: 112e3
		},
		{
			name: "Cat tembok interior",
			uom: "Kaleng",
			price: 185e3
		},
		{
			name: "Paku 2 inch",
			uom: "Kg",
			price: 18e3
		},
		{
			name: "Triplek 9 mm",
			uom: "Lembar",
			price: 95e3
		},
		{
			name: "Keramik 40x40",
			uom: "Dus",
			price: 68e3
		},
		{
			name: "Pasir cor",
			uom: "M3",
			price: 28e4
		},
		{
			name: "Bata merah",
			uom: "Pcs",
			price: 900
		},
		{
			name: "Hollow 4x4",
			uom: "Batang",
			price: 72e3
		},
		{
			name: "Kawat beton",
			uom: "Roll",
			price: 54e3
		},
		{
			name: "Genteng metal",
			uom: "Lembar",
			price: 48e3
		},
		{
			name: "Pipa PVC 3 inch",
			uom: "Batang",
			price: 86e3
		},
		{
			name: "Kran air 1/2",
			uom: "Pcs",
			price: 35e3
		},
		{
			name: "Lampu LED 15W",
			uom: "Pcs",
			price: 28e3
		},
		{
			name: "Kabel NYM 2x1.5",
			uom: "Meter",
			price: 7500
		},
		{
			name: "Stop kontak",
			uom: "Pcs",
			price: 22e3
		},
		{
			name: "Engsel pintu",
			uom: "Pcs",
			price: 14e3
		},
		{
			name: "Closet duduk",
			uom: "Unit",
			price: 89e4
		},
		{
			name: "Pompa air",
			uom: "Unit",
			price: 125e4
		},
		{
			name: "Gerinda 4 inch",
			uom: "Unit",
			price: 41e4
		},
		{
			name: "Bor cordless",
			uom: "Unit",
			price: 675e3
		},
		{
			name: "Cat kayu",
			uom: "Kaleng",
			price: 76e3
		},
		{
			name: "Aerator kolam",
			uom: "Unit",
			price: 34e4
		}
	];
	const goods = [];
	shops.forEach((shop, si) => {
		const count = si % 3 === 0 ? 2 : 1;
		for (let k = 0; k < count; k++) {
			const item = catalog[(si * 2 + k) % catalog.length];
			const buy = item.price + ri(-3, 8) * 1e3;
			const h1 = addDays("2026-08-12", -ri(10, 200));
			const h2 = addDays(h1, ri(15, 60));
			const h3 = addDays(h2, ri(10, 40));
			goods.push({
				id: `g${goods.length + 1}`,
				shopId: shop.id,
				name: item.name,
				uom: item.uom,
				buyPrice: buy,
				history: [
					{
						date: h1,
						price: Math.max(1e3, buy - ri(1, 6) * 1e3)
					},
					{
						date: h2,
						price: Math.max(1e3, buy - ri(0, 3) * 1e3)
					},
					{
						date: h3,
						price: buy
					}
				],
				pendingVerify: rng() < .22,
				deletedAt: null
			});
		}
	});
	const categories = [
		"Tetap",
		"Kontrak",
		"Freelance",
		"Magang",
		"Harian"
	];
	const types = [
		"Harian",
		"Bulanan",
		"Borongan",
		"Harian",
		"Bulanan"
	];
	const assignments = [];
	projects.forEach((p, pi) => {
		const take = p.status === "done" ? 4 : 5;
		for (let i = 0; i < take; i++) {
			const member = members[(pi * 4 + i * 3) % members.length];
			const empType = types[(pi + i) % types.length];
			assignments.push({
				id: `a${assignments.length + 1}`,
				projectId: p.id,
				memberId: member.id,
				category: categories[(pi + i) % categories.length],
				baseSalary: empType === "Bulanan" ? ri(28, 55) * 1e5 : ri(8, 18) * 1e4,
				workDays: empType === "Bulanan" ? ri(22, 26) : ri(20, 26),
				hoursPerDay: ri(7, 9),
				empType,
				nominal: empType === "Harian" ? ri(12, 25) * 1e3 : empType === "Borongan" ? ri(150, 400) * 1e3 : ri(25, 45) * 1e3,
				note: i === 0 ? "Mandor lapangan" : "",
				tolerance: ri(0, 2) * 15,
				extraTolerance: ri(0, 2) * 10,
				order: i,
				pendingVerify: rng() < .28,
				deletedAt: null
			});
		}
	});
	const notes = [
		"Material tahap 1",
		"Tambahan lapangan",
		"Pengganti retur",
		"Kerja borongan minggu ini",
		"Stok gudang",
		"Urgent site"
	];
	const purchases = [];
	const payrolls = [];
	const otherCosts = [];
	const attendances = [];
	const overtimes = [];
	const inventories = [];
	const notas = [];
	const driveFiles = [];
	const conditions = [
		"Baik",
		"Layak Pakai",
		"Perlu Perbaikan",
		"Baik",
		"Rusak"
	];
	projects.forEach((p) => {
		const factor = p.id === "p-ikan" ? 1.18 : p.id === "p-creative" ? .22 : p.id === "p-gudang" ? .74 : .46;
		const target = Math.round(p.budget * factor);
		const barangTarget = Math.round(target * .46);
		const gajiTarget = Math.round(target * .2);
		const absenTarget = Math.round(target * .18);
		const lainTarget = Math.round(target * .1);
		const otTarget = Math.round(target * .06);
		const pas = assignments.filter((a) => a.projectId === p.id);
		const spanStart = p.startDate;
		const spanEnd = p.doneDate ?? "2026-11-10";
		const mkDate = () => addDays(spanStart, ri(0, Math.max(1, Math.round((new Date(spanEnd).getTime() - new Date(spanStart).getTime()) / 864e5))));
		let left = barangTarget;
		const nBuy = ri(6, 9);
		for (let i = 0; i < nBuy; i++) {
			const g = pick(goods);
			const qty = ri(2, 40);
			const chunk = i === nBuy - 1 ? left : Math.max(qty * 5e3, Math.round(left / (nBuy - i)));
			const price = Math.max(1e3, Math.round(chunk / qty));
			const base = Math.max(500, price - ri(-4e3, 8e3));
			purchases.push({
				id: id("b"),
				projectId: p.id,
				date: mkDate(),
				shopId: g.shopId,
				goodsId: g.id,
				basePrice: base,
				price,
				qty,
				note: pick(notes),
				operator: pick(users).username,
				deletedAt: null
			});
			left -= price * qty;
		}
		left = gajiTarget;
		const nPay = ri(5, 8);
		for (let i = 0; i < nPay; i++) {
			const a = pick(pas);
			const amount = i === nPay - 1 ? Math.max(5e4, left) : Math.max(5e4, Math.round(left / (nPay - i) / 1e3) * 1e3);
			const kind = rng() < .22 ? "Hutang" : "Gaji";
			payrolls.push({
				id: id("gj"),
				projectId: p.id,
				date: mkDate(),
				assignmentId: a.id,
				amount: kind === "Hutang" ? Math.round(amount * .25) : amount,
				kind,
				method: rng() < .45 ? "Transfer" : "Cash",
				note: kind === "Hutang" ? "Kasbon" : "Pembayaran periode",
				operator: pick(users).username,
				pendingVerify: rng() < .3,
				deletedAt: null
			});
			left -= amount;
		}
		pas.forEach((a) => {
			const days = ri(4, 7);
			for (let i = 0; i < days; i++) {
				const nominal = a.nominal;
				const hadir = rng() < .82;
				attendances.push({
					id: id("ab"),
					projectId: p.id,
					assignmentId: a.id,
					date: addDays(spanEnd, -ri(0, 40)),
					status: hadir ? "Hadir" : rng() < .5 ? "Izin" : "Alpa",
					nominal,
					totalGaji: hadir ? nominal : 0,
					totalHutang: rng() < .15 ? ri(1, 4) * 25e3 : 0,
					presence: hadir ? "1" : "0",
					pendingVerify: rng() < .2,
					deletedAt: null
				});
			}
		});
		const absSum = attendances.filter((x) => x.projectId === p.id).reduce((s, x) => s + x.totalGaji, 0);
		if (absSum > 0 && absenTarget > 0) {
			const ratio = absenTarget / absSum;
			attendances.forEach((x) => {
				if (x.projectId === p.id) {
					x.totalGaji = Math.round(x.totalGaji * ratio);
					x.nominal = x.presence === "1" ? x.totalGaji : x.nominal;
				}
			});
		}
		let lainLeft = lainTarget;
		const nLain = ri(3, 5);
		for (let i = 0; i < nLain; i++) {
			const qty = ri(1, 6);
			const chunk = i === nLain - 1 ? Math.max(1e4, lainLeft) : Math.max(1e4, Math.round(lainLeft / (nLain - i)));
			const cost = Math.max(1e3, Math.round(chunk / qty));
			otherCosts.push({
				id: id("bl"),
				projectId: p.id,
				date: `${mkDate()}T${String(ri(7, 17)).padStart(2, "0")}:${String(ri(0, 59)).padStart(2, "0")}`,
				name: pick([
					"Sewa alat",
					"Transport material",
					"Konsumsi tukang",
					"Keamanan malam",
					"Bahan bakar",
					"Administrasi"
				]),
				cost,
				qty,
				note: pick(notes),
				operator: pick(users).username,
				deletedAt: null
			});
			lainLeft -= cost * qty;
		}
		let otLeft = otTarget;
		const nOt = ri(2, 4);
		for (let i = 0; i < nOt; i++) {
			const qty = ri(2, 10);
			const chunk = i === nOt - 1 ? Math.max(2e4, otLeft) : Math.max(2e4, Math.round(otLeft / (nOt - i)));
			const price = Math.max(5e3, Math.round(chunk / qty));
			const mem = memberByIdSafe(members, pick(pas).memberId);
			overtimes.push({
				id: id("ot"),
				projectId: p.id,
				date: mkDate(),
				name: mem?.name ?? "Tukang",
				qty,
				price,
				note: "From APP Absen",
				operator: "-",
				deletedAt: null
			});
			otLeft -= price * qty;
		}
		for (let i = 0; i < ri(2, 4); i++) inventories.push({
			id: id("iv"),
			projectId: p.id,
			date: mkDate(),
			name: pick(catalog).name,
			qty: String(ri(1, 24)),
			condition: pick(conditions),
			note: pick([
				"Gudang site",
				"Dipinjam mandor",
				"Sisa cor",
				""
			]),
			photos: [],
			deletedAt: null
		});
		for (let i = 0; i < 2; i++) {
			const g = pick(goods);
			notas.push({
				id: id("nt"),
				projectId: p.id,
				date: mkDate(),
				note: `Nota ${shopNameOf(shops, g.shopId)}`,
				pendingVerify: rng() < .35,
				image: notaSvg(`Nota ${p.name}`, [
					shopNameOf(shops, g.shopId),
					g.name,
					`Qty ${ri(1, 12)} ${g.uom}`,
					`Total Rp ${ri(2, 80) * 1e5}`,
					fmtSeed(mkDate())
				]),
				deletedAt: null
			});
		}
		driveFiles.push({
			id: id("df"),
			projectId: p.id,
			kind: "absensi",
			name: `project-absensi-${p.id}.xlsx`,
			status: "uploaded",
			syncedAt: "2026-11-08T09:20:00",
			size: `${ri(18, 86)} KB`
		}, {
			id: id("df"),
			projectId: p.id,
			kind: "item",
			name: `project-item-${p.id}.xlsx`,
			status: rng() < .15 ? "failed" : "uploaded",
			syncedAt: "2026-11-09T14:05:00",
			size: `${ri(22, 120)} KB`
		});
	});
	const wallets = [
		"Shopee Food Sidni",
		"Shopee Aff Muk Ria",
		"TikTok Gerai Galaksi",
		"TikTok Clarissa",
		"TikTok Roti Propelle",
		"Lazada Affiliate",
		"Tokopedia Publisher",
		"Shopee Live Ria",
		"Shopee Mall Official",
		"TikTok Shop Harian",
		"Blibli Official",
		"Bukalapak Grosir",
		"WhatsApp Catalog",
		"Instagram Shop",
		"Facebook Marketplace",
		"Google Merchant",
		"Shopee Express Hub",
		"Tokopedia Mitra"
	].map((name, i) => ({
		id: i + 1,
		name,
		picUserId: users[i % users.length].id,
		order: i,
		deletedAt: null
	}));
	const walletTxs = [];
	const saleNotes = [
		"%Pesanan 18 || Pesanan 42 || View 980",
		"%Pesanan 7 || Pesanan 21 || View 430",
		"Penjualan harian marketplace",
		"Order repeat customer",
		"Flash sale malam"
	];
	const costNotes = [
		"Iklan toko",
		"Ongkir subsidi",
		"Packing",
		"Refund pembeli",
		"Biaya admin platform"
	];
	wallets.forEach((w) => {
		const n = 5 + w.id % 3;
		for (let i = 0; i < n; i++) {
			const date = addDays("2026-11-12", -ri(0, 45));
			if (i % 3 === 2) walletTxs.push({
				id: id("tx"),
				walletId: w.id,
				kind: "out",
				income: 0,
				capital: 0,
				expense: ri(8, 90) * 1e4,
				paid: rng() < .7,
				note: pick(costNotes),
				date,
				deletedAt: null
			});
			else {
				const income = ri(25, 240) * 1e4;
				walletTxs.push({
					id: id("tx"),
					walletId: w.id,
					kind: "in",
					income,
					capital: Math.round(income * (.35 + rng() * .25)),
					expense: 0,
					paid: rng() < .8,
					note: pick(saleNotes),
					date,
					deletedAt: null
				});
			}
		}
	});
	const tombstones = [];
	const kill = (row, when) => {
		row.deletedAt = `${when}T10:00:00`;
	};
	if (members[19]) {
		kill(members[19], "2026-11-12");
		tombstones.push({
			id: "del1",
			entity: "Anggota",
			label: members[19].name,
			deletedAt: "2026-11-12T10:00:00",
			detail: members[19].address
		});
	}
	if (goods[3]) {
		kill(goods[3], "2026-11-01");
		tombstones.push({
			id: "del2",
			entity: "Barang",
			label: goods[3].name,
			deletedAt: "2026-11-01T10:00:00",
			detail: shopNameOf(shops, goods[3].shopId)
		});
	}
	if (purchases[2]) {
		kill(purchases[2], "2026-10-18");
		tombstones.push({
			id: "del3",
			entity: "Pembelian",
			label: purchases[2].note,
			deletedAt: "2026-10-18T10:00:00",
			detail: purchases[2].operator
		});
	}
	if (inventories[1]) {
		kill(inventories[1], "2026-11-12");
		tombstones.push({
			id: "del4",
			entity: "Inventaris",
			label: inventories[1].name,
			deletedAt: "2026-11-12T08:30:00",
			detail: inventories[1].condition
		});
	}
	return {
		users,
		projects,
		members,
		assignments,
		shops,
		goods,
		wallets,
		walletTxs,
		purchases,
		payrolls,
		otherCosts,
		notas,
		inventories,
		attendances,
		overtimes,
		driveFiles,
		driveHistory: [{
			id: "dh1",
			time: "2026-11-09T14:05:00",
			type: "export",
			file: "project-item-p-sabak.xlsx",
			feature: "Pembelian",
			status: "Berhasil",
			user: "Alfikri27"
		}, {
			id: "dh2",
			time: "2026-11-02T11:12:00",
			type: "export",
			file: "dompet-shopee.csv",
			feature: "Dompet",
			status: "Berhasil",
			user: "admin"
		}],
		drive: {
			connected: false,
			enabled: false,
			authMode: "-",
			connectedAt: "",
			connectedBy: "",
			rootName: "eProyek",
			rootId: ""
		},
		wa: {
			connected: false,
			phone: "",
			active: true,
			events: {
				driveOk: true,
				driveFail: true,
				absensi: true,
				wallet: true,
				gaji: true
			}
		},
		waRecipients: [],
		waLogs: [],
		chats: [],
		tombstones,
		prefs: {
			theme: "dark",
			gray: false,
			sidebarCollapsed: false
		},
		sessionUserId: null
	};
}
function memberByIdSafe(members, id) {
	return members.find((m) => m.id === id);
}
function shopNameOf(shops, id) {
	return shops.find((s) => s.id === id)?.name ?? "-";
}
function fmtSeed(iso) {
	return iso;
}
var seed = createSeed();
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function bury(rows, rowId, tombstones, meta) {
	const row = rows.find((r) => r.id === rowId && !r.deletedAt);
	if (!row) return {
		rows,
		tombstones
	};
	const deletedAt = nowIso();
	const info = meta(row);
	return {
		rows: rows.map((r) => r.id === rowId ? {
			...r,
			deletedAt
		} : r),
		tombstones: [{
			id: uid("del"),
			...info,
			deletedAt
		}, ...tombstones]
	};
}
function withWa(data, key, event, response) {
	if (!data.wa.active || !data.wa.events[key]) return { waLogs: data.waLogs };
	const ok = data.wa.connected && data.waRecipients.length > 0;
	return { waLogs: [{
		id: uid("wa"),
		time: nowIso(),
		event,
		status: ok ? "Terkirim" : "Gagal",
		attempt: 1,
		response: ok ? response : data.wa.connected ? "Tidak ada penerima" : "Account belum tersambung"
	}, ...data.waLogs].slice(0, 100) };
}
var dataKeys = Object.keys(seed);
var useEproyek = create()(persist((set, get) => ({
	...seed,
	hydrated: false,
	login: (username, password) => {
		const u = get().users.find((x) => !x.deletedAt && x.username.toLowerCase() === username.trim().toLowerCase() && x.password === password);
		if (!u) return false;
		set({ sessionUserId: u.id });
		return true;
	},
	logout: () => set({ sessionUserId: null }),
	patchPrefs: (p) => set({ prefs: {
		...get().prefs,
		...p
	} }),
	saveProject: (input) => set((s) => {
		if (input.id) return { projects: s.projects.map((p) => p.id === input.id ? {
			...p,
			name: input.name,
			budget: input.budget,
			startDate: input.startDate,
			estDate: input.estDate,
			picUserId: input.picUserId
		} : p) };
		return { projects: [{
			id: uid("p"),
			name: input.name,
			budget: input.budget,
			startDate: input.startDate,
			estDate: input.estDate,
			doneDate: null,
			status: "running",
			picUserId: input.picUserId,
			deletedAt: null
		}, ...s.projects] };
	}),
	deleteProject: (pid) => set((s) => {
		const next = bury(s.projects, pid, s.tombstones, (p) => ({
			entity: "Project",
			label: p.name,
			detail: `Budget ${p.budget}`
		}));
		return {
			projects: next.rows,
			tombstones: next.tombstones
		};
	}),
	endProject: (pid) => set((s) => ({ projects: s.projects.map((p) => p.id === pid ? {
		...p,
		status: "done",
		doneDate: todayISO()
	} : p) })),
	saveAssignment: (input) => set((s) => {
		if (input.id) return { assignments: s.assignments.map((a) => a.id === input.id ? {
			...a,
			category: input.category,
			baseSalary: input.baseSalary,
			workDays: input.workDays,
			hoursPerDay: input.hoursPerDay,
			empType: input.empType,
			nominal: input.nominal,
			note: input.note
		} : a) };
		const order = s.assignments.filter((a) => a.projectId === input.projectId && !a.deletedAt).length;
		const row = {
			id: uid("a"),
			projectId: input.projectId,
			memberId: input.memberId || "",
			category: input.category,
			baseSalary: input.baseSalary,
			workDays: input.workDays,
			hoursPerDay: input.hoursPerDay,
			empType: input.empType,
			nominal: input.nominal,
			note: input.note,
			tolerance: 0,
			extraTolerance: 0,
			order,
			pendingVerify: true,
			deletedAt: null
		};
		return { assignments: [...s.assignments, row] };
	}),
	deleteAssignment: (aid) => set((s) => {
		const next = bury(s.assignments, aid, s.tombstones, (a) => ({
			entity: "Karyawan Project",
			label: a.memberId,
			detail: a.empType
		}));
		return {
			assignments: next.rows,
			tombstones: next.tombstones
		};
	}),
	reorderAssignments: (projectId, ids) => set((s) => ({ assignments: s.assignments.map((a) => {
		if (a.projectId !== projectId) return a;
		const i = ids.indexOf(a.id);
		return i >= 0 ? {
			...a,
			order: i
		} : a;
	}) })),
	syncAssignment: (aid) => set((s) => ({ assignments: s.assignments.map((a) => a.id === aid ? {
		...a,
		note: a.note || "Diselaraskan dengan data anggota"
	} : a) })),
	savePurchase: (row) => set((s) => {
		if (row.id) return { purchases: s.purchases.map((p) => p.id === row.id ? {
			...p,
			...row,
			id: p.id,
			deletedAt: p.deletedAt
		} : p) };
		return { purchases: [{
			...row,
			id: uid("b"),
			deletedAt: null
		}, ...s.purchases] };
	}),
	deletePurchase: (pid) => set((s) => {
		const next = bury(s.purchases, pid, s.tombstones, (p) => ({
			entity: "Pembelian",
			label: p.note || p.goodsId,
			detail: p.operator
		}));
		return {
			purchases: next.rows,
			tombstones: next.tombstones
		};
	}),
	savePayroll: (row) => set((s) => {
		const wa = withWa(s, "gaji", "Gaji diperbarui", `${row.kind} ${row.amount}`);
		if (row.id) return {
			payrolls: s.payrolls.map((p) => p.id === row.id ? {
				...p,
				...row,
				id: p.id,
				pendingVerify: p.pendingVerify,
				deletedAt: p.deletedAt
			} : p),
			...wa
		};
		return {
			payrolls: [{
				...row,
				id: uid("gj"),
				pendingVerify: true,
				deletedAt: null
			}, ...s.payrolls],
			...wa
		};
	}),
	deletePayroll: (pid) => set((s) => {
		const next = bury(s.payrolls, pid, s.tombstones, (p) => ({
			entity: "Gaji",
			label: p.kind,
			detail: String(p.amount)
		}));
		return {
			payrolls: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveCost: (row) => set((s) => {
		if (row.id) return { otherCosts: s.otherCosts.map((p) => p.id === row.id ? {
			...p,
			...row,
			id: p.id,
			deletedAt: p.deletedAt
		} : p) };
		return { otherCosts: [{
			...row,
			id: uid("bl"),
			deletedAt: null
		}, ...s.otherCosts] };
	}),
	deleteCost: (pid) => set((s) => {
		const next = bury(s.otherCosts, pid, s.tombstones, (p) => ({
			entity: "Biaya Lain",
			label: p.name,
			detail: String(p.cost * p.qty)
		}));
		return {
			otherCosts: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveNota: (row) => set((s) => ({ notas: [{
		id: uid("nt"),
		projectId: row.projectId,
		image: row.image,
		note: row.note,
		date: row.date,
		pendingVerify: true,
		deletedAt: null
	}, ...s.notas] })),
	deleteNota: (nid) => set((s) => {
		const next = bury(s.notas, nid, s.tombstones, (n) => ({
			entity: "Nota",
			label: n.note || "Nota",
			detail: n.date
		}));
		return {
			notas: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveInventory: (row) => set((s) => {
		if (row.id) return { inventories: s.inventories.map((p) => p.id === row.id ? {
			...p,
			...row,
			id: p.id,
			photos: p.photos,
			deletedAt: p.deletedAt
		} : p) };
		return { inventories: [{
			...row,
			id: uid("iv"),
			photos: [],
			deletedAt: null
		}, ...s.inventories] };
	}),
	deleteInventory: (iid) => set((s) => {
		const next = bury(s.inventories, iid, s.tombstones, (p) => ({
			entity: "Inventaris",
			label: p.name,
			detail: p.condition
		}));
		return {
			inventories: next.rows,
			tombstones: next.tombstones
		};
	}),
	addInventoryPhoto: (iid, image, note) => set((s) => ({ inventories: s.inventories.map((p) => p.id === iid ? {
		...p,
		photos: [...p.photos, {
			id: uid("ph"),
			image,
			note
		}]
	} : p) })),
	saveGoods: (row) => set((s) => {
		if (row.id) return { goods: s.goods.map((g) => {
			if (g.id !== row.id) return g;
			const history = g.buyPrice !== row.buyPrice ? [...g.history, {
				date: row.priceDate || todayISO(),
				price: row.buyPrice
			}] : g.history;
			return {
				...g,
				shopId: row.shopId,
				name: row.name,
				uom: row.uom,
				buyPrice: row.buyPrice,
				history
			};
		}) };
		return { goods: [{
			id: uid("g"),
			shopId: row.shopId,
			name: row.name,
			uom: row.uom,
			buyPrice: row.buyPrice,
			history: [{
				date: row.priceDate || todayISO(),
				price: row.buyPrice
			}],
			pendingVerify: true,
			deletedAt: null
		}, ...s.goods] };
	}),
	updateGoodsPrice: (gid, price, date) => set((s) => ({ goods: s.goods.map((g) => g.id === gid ? {
		...g,
		buyPrice: price,
		history: [...g.history, {
			date,
			price
		}]
	} : g) })),
	deleteGoods: (gid) => set((s) => {
		const next = bury(s.goods, gid, s.tombstones, (g) => ({
			entity: "Barang",
			label: g.name,
			detail: g.uom
		}));
		return {
			goods: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveShop: (row) => set((s) => {
		if (row.id) return { shops: s.shops.map((p) => p.id === row.id ? {
			...p,
			...row,
			id: p.id,
			deletedAt: p.deletedAt
		} : p) };
		return { shops: [{
			...row,
			id: uid("s"),
			deletedAt: null
		}, ...s.shops] };
	}),
	deleteShop: (sid) => set((s) => {
		const next = bury(s.shops, sid, s.tombstones, (p) => ({
			entity: "Toko",
			label: p.name,
			detail: p.phone
		}));
		return {
			shops: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveMember: (row) => set((s) => {
		if (row.id) return { members: s.members.map((p) => p.id === row.id ? {
			...p,
			...row,
			id: p.id,
			projectId: p.projectId,
			deletedAt: p.deletedAt
		} : p) };
		return { members: [{
			...row,
			id: uid("m"),
			projectId: null,
			deletedAt: null
		}, ...s.members] };
	}),
	deleteMember: (mid) => set((s) => {
		const next = bury(s.members, mid, s.tombstones, (p) => ({
			entity: "Anggota",
			label: p.name,
			detail: p.whatsapp
		}));
		return {
			members: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveUser: (row) => set((s) => {
		if (row.id) return { users: s.users.map((u) => u.id === row.id ? {
			...u,
			username: row.username,
			phone: row.phone,
			role: row.role,
			password: row.password || u.password
		} : u) };
		return { users: [...s.users, {
			id: uid("u"),
			username: row.username,
			phone: row.phone,
			role: row.role,
			password: row.password,
			deletedAt: null
		}] };
	}),
	deleteUser: (uid_) => set((s) => {
		if (uid_ === s.sessionUserId) return s;
		const next = bury(s.users, uid_, s.tombstones, (p) => ({
			entity: "User",
			label: p.username,
			detail: p.role
		}));
		return {
			users: next.rows,
			tombstones: next.tombstones
		};
	}),
	saveWallet: (row) => set((s) => {
		if (row.id) return { wallets: s.wallets.map((w) => w.id === row.id ? {
			...w,
			name: row.name,
			picUserId: row.picUserId
		} : w) };
		const nextId = s.wallets.reduce((m, w) => Math.max(m, w.id), 0) + 1;
		const order = s.wallets.filter((w) => !w.deletedAt).length;
		return { wallets: [...s.wallets, {
			id: nextId,
			name: row.name,
			picUserId: row.picUserId,
			order,
			deletedAt: null
		}] };
	}),
	deleteWallet: (wid) => set((s) => {
		const row = s.wallets.find((w) => w.id === wid && !w.deletedAt);
		if (!row) return s;
		const deletedAt = nowIso();
		return {
			wallets: s.wallets.map((w) => w.id === wid ? {
				...w,
				deletedAt
			} : w),
			tombstones: [{
				id: uid("del"),
				entity: "Dompet",
				label: row.name,
				detail: `id ${row.id}`,
				deletedAt
			}, ...s.tombstones]
		};
	}),
	reorderWallets: (ids) => set((s) => ({ wallets: s.wallets.map((w) => {
		const i = ids.indexOf(w.id);
		return i >= 0 ? {
			...w,
			order: i
		} : w;
	}) })),
	saveWalletTx: (row) => {
		const id = row.id || uid("tx");
		set((s) => {
			const wa = withWa(s, "wallet", "Transaksi wallet baru", row.kind === "in" ? `Pemasukan ${row.income}` : `Pengeluaran ${row.expense}`);
			if (row.id) return {
				walletTxs: s.walletTxs.map((t) => t.id === row.id ? {
					...t,
					...row,
					id: t.id,
					deletedAt: t.deletedAt
				} : t),
				...wa
			};
			return {
				walletTxs: [{
					...row,
					id,
					deletedAt: null
				}, ...s.walletTxs],
				...wa
			};
		});
		return id;
	},
	deleteWalletTx: (tid) => set((s) => {
		const next = bury(s.walletTxs, tid, s.tombstones, (t) => ({
			entity: "Transaksi Dompet",
			label: t.note || t.kind,
			detail: t.date
		}));
		return {
			walletTxs: next.rows,
			tombstones: next.tombstones
		};
	}),
	connectDrive: () => set((s) => {
		const user = sessionUser(s);
		return { drive: {
			...s.drive,
			connected: true,
			enabled: true,
			authMode: "oauth_user",
			connectedAt: nowIso(),
			connectedBy: user?.username ?? "-"
		} };
	}),
	disconnectDrive: () => set((s) => ({ drive: {
		...s.drive,
		connected: false,
		enabled: false,
		authMode: "-",
		connectedAt: "",
		connectedBy: ""
	} })),
	saveDriveRoot: (rootName, rootId) => set((s) => ({ drive: {
		...s.drive,
		rootName,
		rootId: rootId || s.drive.rootId || uid("fld")
	} })),
	pushDrive: (entry) => set((s) => {
		const user = sessionUser(s);
		const status = entry.status ?? (s.drive.connected ? "Berhasil" : "Gagal");
		const history = {
			id: uid("dh"),
			time: nowIso(),
			type: entry.type,
			file: entry.file,
			feature: entry.feature,
			status,
			user: user?.username ?? "-"
		};
		const wa = withWa(s, status === "Berhasil" ? "driveOk" : "driveFail", status === "Berhasil" ? "Drive export berhasil" : "Drive export gagal", entry.file);
		return {
			driveHistory: [history, ...s.driveHistory],
			...wa
		};
	}),
	removeDriveFile: (fid) => set((s) => ({ driveFiles: s.driveFiles.filter((f) => f.id !== fid) })),
	saveWa: (wa) => set({ wa }),
	connectWa: (phone) => set((s) => ({ wa: {
		...s.wa,
		phone,
		connected: true
	} })),
	addRecipient: (name, phone) => set((s) => ({ waRecipients: [...s.waRecipients, {
		id: uid("wr"),
		name,
		phone
	}] })),
	removeRecipient: (rid) => set((s) => ({ waRecipients: s.waRecipients.filter((r) => r.id !== rid) })),
	sendWaTest: (message) => set((s) => {
		const ok = s.wa.connected && s.waRecipients.length > 0 && s.wa.active;
		return { waLogs: [{
			id: uid("wa"),
			time: nowIso(),
			event: "Test WhatsApp Notification",
			status: ok ? "Terkirim" : "Gagal",
			attempt: 1,
			response: ok ? message.slice(0, 180) : !s.wa.connected ? "Account belum tersambung" : !s.wa.active ? "Notifikasi nonaktif" : "Tidak ada penerima"
		}, ...s.waLogs] };
	}),
	pushChat: (text, reply) => set((s) => ({ chats: [
		...s.chats,
		{
			id: uid("cu"),
			role: "user",
			text,
			time: nowIso()
		},
		{
			id: uid("ca"),
			role: "ai",
			text: reply,
			time: nowIso()
		}
	] })),
	clearChat: () => set({ chats: [] })
}), {
	name: "eproyek-v1",
	skipHydration: true,
	partialize: (s) => {
		const out = {};
		for (const k of dataKeys) out[k] = s[k];
		return out;
	}
}));
function rehydrateEproyek() {
	return useEproyek.persist.rehydrate();
}
var toastN = 0;
var useUi = create((set, get) => ({
	projectModal: null,
	walletAdd: false,
	walletSort: false,
	toasts: [],
	confirm: null,
	toast: (text) => {
		const id = `t${++toastN}`;
		set((s) => ({ toasts: [...s.toasts, {
			id,
			text
		}] }));
		setTimeout(() => {
			set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
		}, 2800);
	},
	ask: (message, ok = "Hapus") => new Promise((resolve) => {
		set({ confirm: {
			message,
			ok,
			resolve
		} });
	}),
	closeConfirm: (v) => {
		get().confirm?.resolve(v);
		set({ confirm: null });
	},
	openProjectAdd: () => set({ projectModal: { mode: "add" } }),
	openProjectEdit: (id) => set({ projectModal: {
		mode: "edit",
		id
	} }),
	closeProject: () => set({ projectModal: null }),
	setWalletAdd: (v) => set({ walletAdd: v }),
	setWalletSort: (v) => set({ walletSort: v })
}));
function useGo() {
	const router = useRouter();
	return (path) => {
		router.history.push(path);
	};
}
function useTitle(title) {
	(0, import_react.useEffect)(() => {
		document.title = title;
	}, [title]);
}
function Logo({ word = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: 10,
			fontWeight: 650,
			letterSpacing: "-0.03em",
			fontSize: 18
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: "28",
			height: "28",
			viewBox: "0 0 32 32",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "16",
				r: "12.5",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.2"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M21.5 16.2a5.6 5.6 0 1 1-1.7-4",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			})]
		}), word ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "brand-text",
			children: "eProyek"
		}) : null]
	});
}
function Modal({ open, title, onClose, children, wide }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) {
			setReady(false);
			return;
		}
		const t = window.setTimeout(() => setReady(true), 280);
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => {
			window.clearTimeout(t);
			window.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-back",
		onMouseDown: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `modal${wide ? " wide" : ""}`,
			role: "dialog",
			"aria-modal": true,
			onMouseDown: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-h",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-plain",
					type: "button",
					"aria-label": "Tutup",
					onClick: onClose,
					children: "×"
				})]
			}), ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal-b",
				children
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "spin-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading..." })]
			})]
		})
	});
}
function Field({ label, required, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [label, required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "req",
			children: " *"
		}) : null] }), children]
	});
}
function TextInput({ value, onChange, placeholder, type = "text", icon }) {
	const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: "control",
		type,
		value,
		placeholder,
		onChange: (e) => onChange(e.target.value)
	});
	if (!icon) return input;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "icon-field",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "lead",
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "control with-icon",
			type,
			value,
			placeholder,
			onChange: (e) => onChange(e.target.value)
		})]
	});
}
function TextArea({ value, onChange, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: "area",
		value,
		placeholder,
		onChange: (e) => onChange(e.target.value)
	});
}
function Select2({ value, onChange, options, placeholder }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const fn = (e) => {
			if (!ref.current?.contains(e.target)) setOpen(false);
		};
		window.addEventListener("mousedown", fn);
		return () => window.removeEventListener("mousedown", fn);
	}, []);
	const current = options.find((o) => o.value === value);
	const list = options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "select2",
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "select2-btn",
			onClick: () => setOpen((v) => !v),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: { color: current ? "inherit" : "var(--muted)" },
				children: current?.label || placeholder
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 16 })]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "select2-pop",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "control",
				autoFocus: true,
				placeholder: "Cari...",
				value: q,
				onChange: (e) => setQ(e.target.value)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "select2-list",
				children: [list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "empty",
					children: "Tidak ada data"
				}) : null, list.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `select2-opt${o.value === value ? " on" : ""}`,
					onClick: () => {
						onChange(o.value);
						setOpen(false);
						setQ("");
					},
					children: o.label
				}, o.value))]
			})]
		}) : null]
	});
}
function NativeSelect({ value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		className: "select",
		value,
		onChange: (e) => onChange(e.target.value),
		children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
			value: o.value,
			children: o.label
		}, o.value))
	});
}
function DataTable({ rows, columns, pageSizes, defaultPageSize, footer, empty, resetKey }) {
	const [size, setSize] = (0, import_react.useState)(defaultPageSize);
	const [page, setPage] = (0, import_react.useState)(1);
	const [sortKey, setSortKey] = (0, import_react.useState)(null);
	const [sortDir, setSortDir] = (0, import_react.useState)("asc");
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [resetKey, size]);
	const sorted = (0, import_react.useMemo)(() => {
		if (!sortKey) return rows;
		const col = columns.find((c) => c.key === sortKey);
		if (!col?.sort) return rows;
		const get = col.sort;
		return [...rows].sort((a, b) => {
			const av = get(a);
			const bv = get(b);
			const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
			return sortDir === "asc" ? cmp : -cmp;
		});
	}, [
		rows,
		sortKey,
		sortDir,
		columns
	]);
	const pages = Math.max(1, Math.ceil(sorted.length / size));
	const safe = Math.min(page, pages);
	const start = (safe - 1) * size;
	const slice = sorted.slice(start, start + size);
	const from = sorted.length === 0 ? 0 : start + 1;
	const to = Math.min(sorted.length, start + slice.length);
	const foot = footer === "id" ? `Data ${from} s/d ${to} dari ${sorted.length} Data` : `Showing ${from} to ${to} of ${sorted.length} entries`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "table-scroll",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "data",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				className: c.align || void 0,
				children: c.sort ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "sort-h",
					onClick: () => {
						if (sortKey === c.key) setSortDir((d) => d === "asc" ? "desc" : "asc");
						else {
							setSortKey(c.key);
							setSortDir("asc");
						}
					},
					children: [c.header, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sortKey === c.key ? sortDir === "asc" ? "↑" : "↓" : "↕" })]
				}) : c.header
			}, c.key)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: slice.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				colSpan: columns.length,
				className: "empty",
				children: empty
			}) }) : slice.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: c.align || void 0,
				children: c.render(row, start + i)
			}, c.key)) }, i)) })]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "table-foot",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: foot }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				display: "flex",
				gap: 8,
				alignItems: "center"
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				className: "mini",
				value: size,
				"aria-label": "entries per page",
				onChange: (e) => setSize(Number(e.target.value)),
				children: pageSizes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: n,
					children: n
				}, n))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pager",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: safe <= 1,
						onClick: () => setPage(1),
						"aria-label": "Pertama",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: safe <= 1,
						onClick: () => setPage(safe - 1),
						"aria-label": "Sebelumnya",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "on",
						children: safe
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: safe >= pages,
						onClick: () => setPage(safe + 1),
						"aria-label": "Berikutnya",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: safe >= pages,
						onClick: () => setPage(pages),
						"aria-label": "Terakhir",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { size: 14 })
					})
				]
			})]
		})]
	})] });
}
function SearchBox({ value, onChange, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "search",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			placeholder,
			onChange: (e) => onChange(e.target.value)
		})]
	});
}
function Money({ value }) {
	const neg = value < 0;
	const abs = Math.abs(Math.round(value)).toLocaleString("id-ID");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: neg ? "neg" : void 0,
		children: neg ? `Rp -${abs}` : `Rp ${abs}`
	});
}
function Toasts() {
	const toasts = useUi((s) => s.toasts);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "toast-wrap",
		children: toasts.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "toast",
			children: t.text
		}, t.id))
	});
}
function ConfirmDialog() {
	const confirm = useUi((s) => s.confirm);
	const close = useUi((s) => s.closeConfirm);
	if (!confirm) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-back",
		onMouseDown: () => close(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal",
			role: "dialog",
			"aria-modal": true,
			onMouseDown: (e) => e.stopPropagation(),
			style: { width: 420 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal-h",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Konfirmasi" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-b",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: { margin: 0 },
					children: confirm.message
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						justifyContent: "flex-end",
						gap: 8
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-ghost",
						type: "button",
						onClick: () => close(false),
						children: "Batal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-red",
						type: "button",
						onClick: () => close(true),
						children: confirm.ok
					})]
				})]
			})]
		})
	});
}
async function confirmDelete(message = "Hapus data ini?") {
	return useUi.getState().ask(message, "Hapus");
}
function GlobalModals() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletAddModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletSortModal, {})
	] });
}
function ProjectModal() {
	const modal = useUi((s) => s.projectModal);
	const close = useUi((s) => s.closeProject);
	const toast = useUi((s) => s.toast);
	const projects = useEproyek((s) => s.projects);
	const users = useEproyek((s) => s.users);
	const save = useEproyek((s) => s.saveProject);
	const editing = modal && modal.mode === "edit" ? projects.find((p) => p.id === modal.id) : null;
	const [startDate, setStart] = (0, import_react.useState)(todayISO());
	const [estDate, setEst] = (0, import_react.useState)(todayISO());
	const [name, setName] = (0, import_react.useState)("");
	const [budget, setBudget] = (0, import_react.useState)("");
	const [pic, setPic] = (0, import_react.useState)("");
	const [err, setErr] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!modal) return;
		if (editing) {
			setStart(editing.startDate);
			setEst(editing.estDate);
			setName(editing.name);
			setBudget(String(editing.budget));
			setPic(editing.picUserId);
		} else {
			setStart(todayISO());
			setEst(todayISO());
			setName("");
			setBudget("");
			setPic("");
		}
		setErr("");
	}, [modal, editing]);
	const opts = alive(users).map((u) => ({
		value: u.id,
		label: u.username
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open: !!modal,
		title: modal?.mode === "edit" ? "Edit Data Project" : "Tambah Project Baru",
		onClose: close,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tanggal Mulai",
				required: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: startDate,
					onChange: setStart
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Perkiraan Selesai",
				required: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: estDate,
					onChange: setEst
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Project",
				required: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: setName,
					placeholder: "Tuliskan Nama Project"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Budget",
				required: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: budget,
					onChange: setBudget,
					placeholder: "Tuliskan Budget"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Penanggung Jawab",
				required: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
					value: pic,
					onChange: setPic,
					options: opts,
					placeholder: "--- Pilih User ---"
				})
			}),
			err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "err",
				children: err
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green-d btn-block",
				type: "button",
				onClick: () => {
					if (!name.trim() || !pic || parseMoney(budget) <= 0) {
						setErr("Lengkapi nama, budget, dan penanggung jawab.");
						return;
					}
					save({
						id: editing?.id,
						name: name.trim(),
						budget: parseMoney(budget),
						startDate,
						estDate,
						picUserId: pic
					});
					toast("Project disimpan");
					close();
				},
				children: "Simpan"
			})
		]
	});
}
function WalletAddModal() {
	const open = useUi((s) => s.walletAdd);
	const close = useUi((s) => s.setWalletAdd);
	const toast = useUi((s) => s.toast);
	const users = useEproyek((s) => s.users);
	const save = useEproyek((s) => s.saveWallet);
	const [name, setName] = (0, import_react.useState)("");
	const [pic, setPic] = (0, import_react.useState)("");
	const [err, setErr] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (open) {
			setName("");
			setPic("");
			setErr("");
		}
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open,
		title: "Tambah Dompet Baru",
		onClose: () => close(false),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Dompet",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 16 }),
					value: name,
					onChange: setName,
					placeholder: "Nama Dompet"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Penanggung Jawab",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
					value: pic,
					onChange: setPic,
					placeholder: "--- Pilih Penanggung Jawab ---",
					options: alive(users).map((u) => ({
						value: u.id,
						label: u.username
					}))
				})
			}),
			err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "err",
				children: err
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green-d btn-block",
				type: "button",
				onClick: () => {
					if (!name.trim() || !pic) {
						setErr("Nama dompet dan penanggung jawab wajib diisi.");
						return;
					}
					save({
						name: name.trim(),
						picUserId: pic
					});
					toast("Dompet disimpan");
					close(false);
				},
				children: "Simpan"
			})
		]
	});
}
function WalletSortModal() {
	const open = useUi((s) => s.walletSort);
	const close = useUi((s) => s.setWalletSort);
	const wallets = useEproyek((s) => s.wallets);
	const save = useEproyek((s) => s.reorderWallets);
	const toast = useUi((s) => s.toast);
	const [ids, setIds] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (open) setIds(wallets.filter((w) => !w.deletedAt).sort((a, b) => a.order - b.order || a.id - b.id).map((w) => w.id));
	}, [open, wallets]);
	function move(from, to) {
		if (to < 0 || to >= ids.length) return;
		const next = [...ids];
		const [it] = next.splice(from, 1);
		next.splice(to, 0, it);
		setIds(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open,
		title: "Urutkan Dompet",
		onClose: () => close(false),
		children: [ids.map((id, i) => {
			const w = wallets.find((x) => x.id === id);
			if (!w) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "drag-item",
				draggable: true,
				onDragStart: (e) => e.dataTransfer.setData("text/plain", String(i)),
				onDragOver: (e) => e.preventDefault(),
				onDrop: (e) => {
					e.preventDefault();
					move(Number(e.dataTransfer.getData("text/plain")), i);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { size: 16 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						style: { flex: 1 },
						children: [
							w.name,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hint",
								children: ["id: ", w.id]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-plain",
						type: "button",
						onClick: () => move(i, i - 1),
						"aria-label": "Naik",
						children: "↑"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-plain",
						type: "button",
						onClick: () => move(i, i + 1),
						"aria-label": "Turun",
						children: "↓"
					})
				]
			}, id);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-indigo btn-block",
			type: "button",
			onClick: () => {
				save(ids);
				toast("Urutan dompet disimpan");
				close(false);
			},
			children: "Simpan Urutan"
		})]
	});
}
function parsePath(pathname) {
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
function Shell({ children }) {
	const go = useGo();
	const path = useRouterState({ select: (s) => s.location.pathname });
	const data = useEproyek();
	const user = sessionUser(data);
	const prefs = data.prefs;
	const patch = data.patchPrefs;
	const logout = data.logout;
	const [menu, setMenu] = (0, import_react.useState)(null);
	const [openProyek, setOpenProyek] = (0, import_react.useState)(path.includes("project"));
	const [openDompet, setOpenDompet] = (0, import_react.useState)(path.includes("wallet"));
	const [fly, setFly] = (0, import_react.useState)(null);
	const [fs, setFs] = (0, import_react.useState)(false);
	const [narrow, setNarrow] = (0, import_react.useState)(false);
	const decoded = decodeURIComponent(path);
	const back = parsePath(decoded);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		const apply = (mode) => {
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
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("gray", prefs.gray);
	}, [prefs.gray]);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(max-width: 1024px)");
		const fn = () => setNarrow(mq.matches);
		fn();
		mq.addEventListener("change", fn);
		return () => mq.removeEventListener("change", fn);
	}, []);
	(0, import_react.useEffect)(() => {
		const fn = () => setFs(!!document.fullscreenElement);
		document.addEventListener("fullscreenchange", fn);
		return () => document.removeEventListener("fullscreenchange", fn);
	}, []);
	const compact = narrow || prefs.sidebarCollapsed;
	const wallets = walletAlive(data);
	const active = (href) => decoded === href || decoded.startsWith(href + "/") || href !== "/dashboard" && decoded.startsWith(href);
	function NavLink({ href, icon, children }) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: `nav-link${active(href) ? " active" : ""}`,
			onClick: () => go(href),
			children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "nav-label",
				children
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar${compact ? " compact" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "brand",
					onClick: () => go("/dashboard"),
					style: {
						width: "100%",
						background: "transparent",
						color: "inherit"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { word: !compact })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "side-scroll",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "group-label",
							children: "NAVIGATION"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/dashboard",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { size: 18 }),
							children: "Dashboard"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "group-label",
							children: "LAYANAN"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `nav-parent${fly === "proyek" ? " open" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `nav-btn${decoded.includes("project") ? " active" : ""}`,
									onClick: () => compact ? setFly(fly === "proyek" ? null : "proyek") : setOpenProyek((v) => !v),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderKanban, { size: 18 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "nav-label",
											children: "Proyek"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											className: "chev",
											size: 16
										})
									]
								}),
								openProyek && !compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "submenu",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-link",
											onClick: () => useUi.getState().openProjectAdd(),
											children: "Project Baru"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `sub-link${active("/project-running") ? " active" : ""}`,
											onClick: () => go("/project-running"),
											children: "Project Berjalan"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `sub-link${active("/project-success") ? " active" : ""}`,
											onClick: () => go("/project-success"),
											children: "Project Selesai"
										})
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flyout",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-link",
											onClick: () => useUi.getState().openProjectAdd(),
											children: "Project Baru"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-link",
											onClick: () => go("/project-running"),
											children: "Project Berjalan"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-link",
											onClick: () => go("/project-success"),
											children: "Project Selesai"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/chat",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 18 }),
							children: "Chat AI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/report",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 18 }),
							children: "Laporan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `nav-parent${fly === "dompet" ? " open" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `nav-btn${decoded.includes("wallet") ? " active" : ""}`,
									onClick: () => compact ? setFly(fly === "dompet" ? null : "dompet") : setOpenDompet((v) => !v),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { size: 18 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "nav-label",
											children: "Dompet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											className: "chev",
											size: 16
										})
									]
								}),
								openDompet && !compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "submenu",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn purple",
											onClick: () => useUi.getState().setWalletAdd(true),
											children: "Tambah Dompet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn blue",
											onClick: () => useUi.getState().setWalletSort(true),
											children: "Urutkan Dompet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn green",
											onClick: () => go("/wallet-statistic"),
											children: "Statistik Dompet"
										}),
										wallets.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: `wallet-link${decoded === `/wallet&id=${w.id}` ? " active" : ""}`,
											onClick: () => go(`/wallet&id=${w.id}`),
											children: w.name
										}, w.id))
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flyout",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn purple",
											onClick: () => useUi.getState().setWalletAdd(true),
											children: "Tambah Dompet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn blue",
											onClick: () => useUi.getState().setWalletSort(true),
											children: "Urutkan Dompet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "sub-btn green",
											onClick: () => go("/wallet-statistic"),
											children: "Statistik Dompet"
										}),
										wallets.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "wallet-link",
											onClick: () => go(`/wallet&id=${w.id}`),
											children: w.name
										}, w.id))
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "group-label",
							children: "MASTER DATA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/inventory",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { size: 18 }),
							children: "Inventaris"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/item",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boxes, { size: 18 }),
							children: "List Barang"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/store",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { size: 18 }),
							children: "Data Toko"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/members",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 18 }),
							children: "Data Anggota"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/users",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 18 }),
							children: "Data User"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "group-label",
							children: "KONFIGURASI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/drive-oauth",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 18 }),
							children: "Google Drive"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
							href: "/whatsapp-notification",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 18 }),
							children: "WhatsApp Notification"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "topbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "icon-plain",
								"aria-label": "Menu",
								onClick: () => patch({ sidebarCollapsed: !prefs.sidebarCollapsed }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
							}),
							back ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "icon-plain",
								"aria-label": "Kembali",
								onClick: () => go(back.back),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 18 })
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pop-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mega-btn",
									onClick: () => setMenu(menu === "mega" ? null : "mega"),
									children: "Mega Menu"
								}), menu === "mega" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "menu-pop left",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mega-grid",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Dashboard & Project" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/project-running");
													setMenu(null);
												},
												children: "Project Berjalan"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/project-success");
													setMenu(null);
												},
												children: "Project Selesai"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/report");
													setMenu(null);
												},
												children: "Laporan"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/verification");
													setMenu(null);
												},
												children: "Verifikasi"
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Master Data" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/users");
													setMenu(null);
												},
												children: "Data User"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/store");
													setMenu(null);
												},
												children: "Data Toko"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/members");
													setMenu(null);
												},
												children: "Data Anggota"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													go("/item");
													setMenu(null);
												},
												children: "Data Barang"
											})
										] })]
									})
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "spacer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "top-actions",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pop-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "icon-plain",
											"aria-label": "Tema",
											onClick: () => setMenu(menu === "theme" ? null : "theme"),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 18 })
										}), menu === "theme" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "menu-pop right theme-pop",
											children: [
												"light",
												"dark",
												"system"
											].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													patch({ theme: t });
													setMenu(null);
												},
												children: [t === "light" ? "Light" : t === "dark" ? "Dark" : "System", prefs.theme === t ? " ✓" : ""]
											}, t))
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "icon-plain",
										"aria-label": "Fullscreen",
										onClick: () => {
											if (document.fullscreenElement) document.exitFullscreen();
											else document.documentElement.requestFullscreen().catch(() => void 0);
										},
										children: fs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { size: 18 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "icon-plain",
										"aria-label": "Grayscale",
										onClick: () => patch({ gray: !prefs.gray }),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { size: 18 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pop-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "user-btn",
											onClick: () => setMenu(menu === "user" ? null : "user"),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "avatar",
													children: (user?.username || "?").slice(0, 1).toUpperCase()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "user-name",
													children: user?.username
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
											]
										}), menu === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "menu-pop right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "menu-note",
												children: "Welcome back 👋!"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "menu-item",
												onClick: () => {
													logout();
													setMenu(null);
													go("/login");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 16 }), " Log Out"]
											})]
										}) : null]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "content",
						children
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "footer",
						children: "© 2026 WSCreator. All right reserved"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalModals, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toasts, {})
		]
	});
}
function Frame() {
	const hydrated = useEproyek((s) => s.hydrated);
	const session = useEproyek((s) => s.sessionUserId);
	const path = useRouterState({ select: (s) => s.location.pathname });
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		let on = true;
		Promise.resolve(rehydrateEproyek()).finally(() => {
			if (on) useEproyek.setState({ hydrated: true });
		});
		return () => {
			on = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const p = decodeURIComponent(path);
		if (!session && p !== "/login") router.history.push("/login");
		else if (session && (p === "/login" || p === "/")) router.history.push("/dashboard");
	}, [
		hydrated,
		session,
		path,
		router
	]);
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "boot",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "boot-logo",
			children: "eProyek"
		})
	});
	if (decodeURIComponent(path) === "/login") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "boot",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "boot-logo",
			children: "eProyek"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
}
var styles_default = "/assets/styles-wCnOngq4.css";
var Route$17 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "eProyek" },
			{
				name: "theme-color",
				content: "#17181e"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: Root
});
function Root() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		"data-theme": "dark",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{var raw=localStorage.getItem(\"eproyek-v1\");if(raw){var p=JSON.parse(raw).state.prefs||{};var t=p.theme||\"dark\";if(t===\"system\")t=matchMedia(\"(prefers-color-scheme: dark)\").matches?\"dark\":\"light\";document.documentElement.dataset.theme=t;if(p.gray)document.documentElement.classList.add(\"gray\");}}catch(e){}" } }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$16 = () => import("./routes-DTEZEvkE.mjs");
var Route$16 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("../_-MXdjqQ3c.mjs");
var Route$15 = createFileRoute("/$")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./chat-BqMEipaq.mjs");
var Route$14 = createFileRoute("/chat")({
	component: lazyRouteComponent($$splitComponentImporter$14, "component"),
	head: () => ({ meta: [{ title: "Chat AI | eProyek" }] })
});
var $$splitComponentImporter$13 = () => import("./dashboard-DtdMI9aA.mjs");
var Route$13 = createFileRoute("/dashboard")({
	component: lazyRouteComponent($$splitComponentImporter$13, "component"),
	head: () => ({ meta: [{ title: "Dashboard | eProyek" }] })
});
var $$splitComponentImporter$12 = () => import("./drive-oauth-Dhx0K5a9.mjs");
var Route$12 = createFileRoute("/drive-oauth")({
	component: lazyRouteComponent($$splitComponentImporter$12, "component"),
	head: () => ({ meta: [{ title: "Google Drive | eProyek" }] })
});
var $$splitComponentImporter$11 = () => import("./inventory-2LyrIK6m.mjs");
var Route$11 = createFileRoute("/inventory")({
	component: lazyRouteComponent($$splitComponentImporter$11, "component"),
	head: () => ({ meta: [{ title: "Data Inventaris | eProyek" }] })
});
var $$splitComponentImporter$10 = () => import("./item-BjSP-mst.mjs");
var Route$10 = createFileRoute("/item")({
	component: lazyRouteComponent($$splitComponentImporter$10, "component"),
	head: () => ({ meta: [{ title: "Data Barang | eProyek" }] })
});
var $$splitComponentImporter$9 = () => import("./login-FlwJ1_JM.mjs");
var Route$9 = createFileRoute("/login")({
	component: lazyRouteComponent($$splitComponentImporter$9, "component"),
	head: () => ({ meta: [{ title: "Sign In | eProyek" }] })
});
var $$splitComponentImporter$8 = () => import("./members-CwBMqzol.mjs");
var Route$8 = createFileRoute("/members")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({ meta: [{ title: "Data Anggota | eProyek" }] })
});
var $$splitComponentImporter$7 = () => import("./project-running-BY74ICyN.mjs");
var Route$7 = createFileRoute("/project-running")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [{ title: "Data Project Berjalan | eProyek" }] })
});
var $$splitComponentImporter$6 = () => import("./project-success-DpBsLiek.mjs");
var Route$6 = createFileRoute("/project-success")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [{ title: "Data Project Selesai | eProyek" }] })
});
var $$splitComponentImporter$5 = () => import("./report-BAipN-KO.mjs");
var Route$5 = createFileRoute("/report")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({ meta: [{ title: "Laporan | eProyek" }] })
});
var $$splitComponentImporter$4 = () => import("./store-B8OhuZQG.mjs");
var Route$4 = createFileRoute("/store")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "Data Toko | eProyek" }] })
});
var $$splitComponentImporter$3 = () => import("./users-DVOM0yEj.mjs");
var Route$3 = createFileRoute("/users")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: "Data Users | eProyek" }] })
});
var $$splitComponentImporter$2 = () => import("./verification-8mR3Jq3z.mjs");
var Route$2 = createFileRoute("/verification")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [{ title: "Verifikasi | eProyek" }] })
});
var $$splitComponentImporter$1 = () => import("./wallet-statistic-BKKNGYOt.mjs");
var Route$1 = createFileRoute("/wallet-statistic")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [{ title: "Statistik Dompet | eProyek" }] })
});
var $$splitComponentImporter = () => import("./whatsapp-notification-C2OEmuZu.mjs");
var Route = createFileRoute("/whatsapp-notification")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [{ title: "WhatsApp Notification | eProyek" }] })
});
var rootRouteChildren = {
	IndexRoute: Route$16.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$17
	}),
	SplatRoute: Route$15.update({
		id: "/$",
		path: "/$",
		getParentRoute: () => Route$17
	}),
	ChatRoute: Route$14.update({
		id: "/chat",
		path: "/chat",
		getParentRoute: () => Route$17
	}),
	DashboardRoute: Route$13.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => Route$17
	}),
	DriveOauthRoute: Route$12.update({
		id: "/drive-oauth",
		path: "/drive-oauth",
		getParentRoute: () => Route$17
	}),
	InventoryRoute: Route$11.update({
		id: "/inventory",
		path: "/inventory",
		getParentRoute: () => Route$17
	}),
	ItemRoute: Route$10.update({
		id: "/item",
		path: "/item",
		getParentRoute: () => Route$17
	}),
	LoginRoute: Route$9.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$17
	}),
	MembersRoute: Route$8.update({
		id: "/members",
		path: "/members",
		getParentRoute: () => Route$17
	}),
	ProjectRunningRoute: Route$7.update({
		id: "/project-running",
		path: "/project-running",
		getParentRoute: () => Route$17
	}),
	ProjectSuccessRoute: Route$6.update({
		id: "/project-success",
		path: "/project-success",
		getParentRoute: () => Route$17
	}),
	ReportRoute: Route$5.update({
		id: "/report",
		path: "/report",
		getParentRoute: () => Route$17
	}),
	StoreRoute: Route$4.update({
		id: "/store",
		path: "/store",
		getParentRoute: () => Route$17
	}),
	UsersRoute: Route$3.update({
		id: "/users",
		path: "/users",
		getParentRoute: () => Route$17
	}),
	VerificationRoute: Route$2.update({
		id: "/verification",
		path: "/verification",
		getParentRoute: () => Route$17
	}),
	WalletStatisticRoute: Route$1.update({
		id: "/wallet-statistic",
		path: "/wallet-statistic",
		getParentRoute: () => Route$17
	}),
	WhatsappNotificationRoute: Route.update({
		id: "/whatsapp-notification",
		path: "/whatsapp-notification",
		getParentRoute: () => Route$17
	})
};
var routeTree = Route$17._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { doneProjects as A, projectPayroll as B, inRange as C, todayISO as D, rp as E, projectAssignments as F, shopName as G, projectSaldo as H, projectAttendance as I, userName as J, spendOf as K, projectCosts as L, goodsById as M, latestPrices as N, alive as O, memberById as P, projectName as R, fmtDateTime as S, readImageFile as T, roleLabel as U, projectPurchases as V, runningProjects as W, walletAlive as X, verifyCount as Y, walletTx as Z, dayDiff as _, Modal as a, fmtClock as b, SearchBox as c, TextInput as d, confirmDelete as f, useEproyek as g, useUi as h, Logo as i, gajiSummary as j, assignmentLabel as k, Select2 as l, useTitle as m, DataTable as n, Money as o, useGo as p, sumTx as q, Field as r, NativeSelect as s, router_exports as t, TextArea as u, downloadCsv as v, parseMoney as w, fmtDate as x, downloadPdf as y, projectOvertime as z };
