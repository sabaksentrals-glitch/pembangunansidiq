import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { G as Eye, c as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { A as doneProjects, W as runningProjects, _ as dayDiff, c as SearchBox, f as confirmDelete, g as useEproyek, h as useUi, m as useTitle, n as DataTable, o as Money, p as useGo, x as fmtDate } from "./router-CkP9cQDb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/project-pages-BDrIt6Hr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectRunningPage() {
	useTitle("Data Project Berjalan | eProyek");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectTable, { mode: "running" });
}
function ProjectSuccessPage() {
	useTitle("Data Project Selesai | eProyek");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectTable, { mode: "done" });
}
function ProjectTable({ mode }) {
	const go = useGo();
	const data = useEproyek();
	const del = useEproyek((s) => s.deleteProject);
	const toast = useUi((s) => s.toast);
	const [q, setQ] = (0, import_react.useState)("");
	const rows = (mode === "running" ? runningProjects(data) : doneProjects(data)).filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
	const base = [
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "name",
			header: "NAMA PROJECT",
			sort: (r) => r.name,
			render: (r) => r.name
		},
		{
			key: "budget",
			header: "BUDGET",
			align: "right",
			sort: (r) => r.budget,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.budget })
		},
		{
			key: "start",
			header: "TANGGAL MULAI",
			sort: (r) => r.startDate,
			render: (r) => fmtDate(r.startDate)
		}
	];
	const cols = mode === "running" ? [
		...base,
		{
			key: "end",
			header: "TANGGAL SELESAI",
			sort: (r) => r.estDate,
			render: (r) => fmtDate(r.estDate)
		},
		{
			key: "act",
			header: "ACTIONS",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Acts, {
				row: r,
				go,
				del,
				toast
			})
		}
	] : [
		...base,
		{
			key: "est",
			header: "TANGGAL PERKIRAAN",
			sort: (r) => r.estDate,
			render: (r) => fmtDate(r.estDate)
		},
		{
			key: "done",
			header: "TANGGAL SELESAI",
			sort: (r) => r.doneDate || "",
			render: (r) => fmtDate(r.doneDate)
		},
		{
			key: "diff",
			header: "SELISIH",
			sort: (r) => r.doneDate ? dayDiff(r.estDate, r.doneDate) : 0,
			render: (r) => r.doneDate ? `${dayDiff(r.estDate, r.doneDate)} hari` : "-"
		},
		{
			key: "act",
			header: "ACTIONS",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Acts, {
				row: r,
				go,
				del,
				toast
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "page-head",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "page-title",
			children: mode === "running" ? "Data Project Berjalan" : "Data Project Selesai"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "page-sub",
			children: mode === "running" ? "Berikut adalah data project yang masih berjalan di eProyek." : "Berikut adalah data project yang sudah selesai di eProyek."
		})] })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "table-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-tools",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
				value: q,
				onChange: setQ,
				placeholder: "Cari Project..."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "tool-row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-cyan",
					type: "button",
					onClick: () => useUi.getState().openProjectAdd(),
					children: "Tambah Project"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: cols,
			pageSizes: mode === "running" ? [
				25,
				50,
				100,
				200
			] : [
				25,
				50,
				100,
				200
			],
			defaultPageSize: 100,
			footer: "id",
			empty: mode === "done" ? "Nothing found." : "No data available in table",
			resetKey: q
		})]
	})] });
}
function Acts({ row, go, del, toast }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "acts",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "icon-btn blue",
				type: "button",
				"aria-label": "Detail",
				onClick: () => go(`/project-details&id=${row.id}`),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 14 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "icon-btn yellow",
				type: "button",
				"aria-label": "Edit",
				onClick: () => useUi.getState().openProjectEdit(row.id),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "icon-btn red",
				type: "button",
				"aria-label": "Hapus",
				onClick: () => {
					confirmDelete("Hapus project ini?").then((ok) => {
						if (!ok) return;
						del(row.id);
						toast("Project dihapus");
					});
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
			})
		]
	});
}
//#endregion
export { ProjectSuccessPage as n, ProjectRunningPage as t };
