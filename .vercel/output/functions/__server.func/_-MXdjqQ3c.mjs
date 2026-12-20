import { i as __toESM } from "./_runtime.mjs";
import { p as useRouterState, q as require_react, x as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { B as Fingerprint, F as History, H as File, I as HardDrive, J as Clock, K as Download, L as GripVertical, M as KeyRound, N as Image, O as MapPin, P as House, R as FolderOpen, V as Files, W as FileDown, a as UserRound, at as Building2, c as Trash2, d as Shield, m as RefreshCw, st as Banknote, v as Phone, y as Pencil } from "./_libs/lucide-react.mjs";
import { B as projectPayroll, C as inRange, D as todayISO, E as rp, F as projectAssignments, G as shopName, I as projectAttendance, K as spendOf, L as projectCosts, M as goodsById, P as memberById, T as readImageFile, V as projectPurchases, a as Modal, c as SearchBox, d as TextInput, f as confirmDelete, g as useEproyek, h as useUi, j as gajiSummary, k as assignmentLabel, l as Select2, m as useTitle, n as DataTable, o as Money, p as useGo, r as Field, s as NativeSelect, u as TextArea, w as parseMoney, x as fmtDate, z as projectOvertime } from "./_ssr/router-CkP9cQDb.mjs";
import { t as useExports } from "./_ssr/export-actions-DFwVNRCh.mjs";
import { t as InventoryForm } from "./_ssr/master-pages-C8yya3ha.mjs";
import { n as WalletDetailPage, t as WalletActPage } from "./_ssr/wallet-pages-C1zWqkvQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_-MXdjqQ3c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATS = [
	"Tetap",
	"Kontrak",
	"Freelance",
	"Magang",
	"Harian"
];
var TYPES = ["Harian", "Bulanan"];
function ProjectDetailPage() {
	const path = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) });
	const id = new URLSearchParams(path.includes("&") ? path.slice(path.indexOf("&") + 1) : "").get("id") || "";
	const data = useEproyek();
	const project = data.projects.find((p) => p.id === id && !p.deletedAt);
	useTitle(project ? `Project Details ${project.name} | eProyek` : "Project Details | eProyek");
	const go = useGo();
	const end = useEproyek((s) => s.endProject);
	const toast = useUi((s) => s.toast);
	const [tab, setTab] = (0, import_react.useState)("karyawan");
	const [openInfo, setOpenInfo] = (0, import_react.useState)(true);
	if (!project) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel",
		children: "Project tidak ditemukan."
	});
	const spend = spendOf(data, project.id);
	const saldo = project.budget - spend.total;
	const tabs = [
		{
			id: "karyawan",
			tip: "Karyawan",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 18 })
		},
		{
			id: "absensi",
			tip: "Data Absensi",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 18 })
		},
		{
			id: "item",
			tip: "Pembelian",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { size: 18 })
		},
		{
			id: "gaji",
			tip: "Informasi Gaji",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { size: 18 })
		},
		{
			id: "biaya",
			tip: "Biaya Lain",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Files, { size: 18 })
		},
		{
			id: "nota",
			tip: "File Nota",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { size: 18 })
		},
		{
			id: "inv",
			tip: "Inventaris",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { size: 18 })
		},
		{
			id: "out",
			tip: "Detail Pengeluaran",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { size: 18 })
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Project Details"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "crumb",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go("/dashboard"),
						children: "Dashboard"
					}),
					" > ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go("/project-running"),
						children: "Project"
					}),
					" > ",
					"Project Details"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel detail-hero",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["#Project - ", project.name] }), project.status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "badge badge-green",
					type: "button",
					onClick: () => void confirmDelete("Akhiri project ini? Project akan pindah ke Project Selesai.").then((ok) => {
						if (!ok) return;
						end(project.id);
						toast("Project diakhiri");
						go("/project-success");
					}),
					children: "Akhiri Project"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "badge badge-green",
					children: "Selesai"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "BUDGET"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: project.budget })
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "SALDO"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: saldo })
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "PENGELUARAN"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: spend.total })
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "STATUS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `badge ${project.status === "running" ? "badge-cyan" : "badge-green"}`,
							children: project.status === "running" ? "Berlangsung" : "Selesai"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "PROJECT MULAI"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: fmtDate(project.startDate)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "PERKIRAAN SELESAI"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "v",
						children: fmtDate(project.estDate)
					})] })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "collapse-h",
				type: "button",
				onClick: () => setOpenInfo((v) => !v),
				children: ["Informasi Menu ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: openInfo ? "▴" : "▾" })]
			}), openInfo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "icon-tabs",
				children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: t.tip,
					className: `icon-tab${tab === t.id ? " on" : ""}`,
					onClick: () => setTab(t.id),
					children: t.icon
				}, t.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { marginTop: 12 },
				children: [
					tab === "karyawan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabEmployees, { projectId: project.id }) : null,
					tab === "absensi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabAbsensi, { projectId: project.id }) : null,
					tab === "item" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabItems, { projectId: project.id }) : null,
					tab === "gaji" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabGaji, { projectId: project.id }) : null,
					tab === "biaya" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBiaya, { projectId: project.id }) : null,
					tab === "nota" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabNota, { projectId: project.id }) : null,
					tab === "inv" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabInv, { projectId: project.id }) : null,
					tab === "out" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabOut, {
						projectId: project.id,
						budget: project.budget
					}) : null
				]
			})] }) : null]
		})
	] });
}
function TabEmployees({ projectId }) {
	const data = useEproyek();
	const save = useEproyek((s) => s.saveAssignment);
	const remove = useEproyek((s) => s.deleteAssignment);
	const reorder = useEproyek((s) => s.reorderAssignments);
	const sync = useEproyek((s) => s.syncAssignment);
	const toast = useUi((s) => s.toast);
	const [q, setQ] = (0, import_react.useState)("");
	const [pageSize, setPageSize] = (0, import_react.useState)(10);
	const [page, setPage] = (0, import_react.useState)(1);
	const [add, setAdd] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [sort, setSort] = (0, import_react.useState)(false);
	const rows = projectAssignments(data, projectId).filter((a) => {
		return (memberById(data, a.memberId)?.name || "").toLowerCase().includes(q.toLowerCase());
	});
	const pages = Math.max(1, Math.ceil(rows.length / pageSize));
	const safe = Math.min(page, pages);
	const slice = rows.slice((safe - 1) * pageSize, safe * pageSize);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tool-row",
			style: { marginBottom: 10 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green",
				type: "button",
				onClick: () => setAdd(true),
				children: "Tambah"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-indigo",
				type: "button",
				onClick: () => setSort(true),
				children: "Urutkan"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-tools",
			style: { padding: 0 },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
				value: q,
				onChange: (v) => {
					setQ(v);
					setPage(1);
				},
				placeholder: "Tuliskan Nama Karyawan"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-tools",
			style: { padding: "10px 0 0" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
				style: {
					fontSize: 12,
					letterSpacing: "0.04em"
				},
				children: "LIST DATA KARYAWAN:"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				className: "mini",
				"aria-label": "entries per page",
				value: pageSize,
				onChange: (e) => {
					setPageSize(Number(e.target.value));
					setPage(1);
				},
				children: [
					10,
					25,
					50
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: n,
					children: n
				}, n))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "emp-grid",
			style: { marginTop: 10 },
			children: slice.map((a) => {
				const m = memberById(data, a.memberId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "emp-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "acts",
						style: {
							display: "flex",
							flexDirection: "column"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn blue",
								type: "button",
								"aria-label": "Edit",
								onClick: () => setEdit(a),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn yellow",
								type: "button",
								"aria-label": "Sync",
								onClick: () => {
									sync(a.id);
									toast("Data karyawan diselaraskan");
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn red",
								type: "button",
								"aria-label": "Hapus",
								onClick: () => void confirmDelete().then((ok) => ok && remove(a.id)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "emp-name",
							children: m?.name || "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dot" }),
							" ",
							a.empType
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "emp-meta",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { size: 13 }),
									" ",
									a.category
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { size: 13 }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: a.nominal })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 13 }),
									" Toleransi: ",
									a.tolerance
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { size: 13 }),
									" Toleransi Tambahan: ",
									a.extraTolerance
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }),
									" ",
									m?.whatsapp || "-"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 13 }),
									" ",
									m?.address || "-"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 13 }),
									" ",
									a.empType
								] })
							]
						})
					] })]
				}, a.id);
			})
		}),
		rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "empty",
			children: "Nothing found."
		}) : null,
		rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-foot",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"Data ",
				(safe - 1) * pageSize + 1,
				" s/d ",
				Math.min(rows.length, safe * pageSize),
				" dari ",
				rows.length,
				" Data"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pager",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: safe <= 1,
						onClick: () => setPage(safe - 1),
						"aria-label": "Sebelumnya",
						children: "‹"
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
						children: "›"
					})
				]
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeModal, {
			open: add,
			title: "Tambah Karyawan ke Project",
			projectId,
			onClose: () => setAdd(false),
			onSave: (v) => {
				save(v);
				toast("Karyawan ditambahkan");
				setAdd(false);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeModal, {
			open: !!edit,
			title: "Ubah Data Karyawan di Project",
			projectId,
			assignment: edit,
			onClose: () => setEdit(null),
			onSave: (v) => {
				save(v);
				toast("Karyawan diperbarui");
				setEdit(null);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortEmployees, {
			open: sort,
			projectId,
			onClose: () => setSort(false),
			onSave: (ids) => {
				reorder(projectId, ids);
				toast("Urutan disimpan");
				setSort(false);
			}
		})
	] });
}
function EmployeeModal({ open, title, projectId, assignment, onClose, onSave }) {
	const members = useEproyek((s) => s.members).filter((m) => !m.deletedAt);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		title,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmpFields, {
			showMember: !assignment,
			member0: assignment?.memberId || "",
			cat0: assignment?.category || "Harian",
			base0: assignment ? String(assignment.baseSalary) : "",
			days0: assignment ? String(assignment.workDays) : "",
			hours0: assignment ? String(assignment.hoursPerDay) : "",
			type0: assignment?.empType === "Borongan" ? "Harian" : assignment?.empType || "Harian",
			nom0: assignment ? String(assignment.nominal) : "",
			note0: assignment?.note || "",
			members: members.map((m) => ({
				value: m.id,
				label: m.name
			})),
			onSave: (v) => onSave({
				id: assignment?.id,
				projectId,
				...v
			})
		}, assignment?.id || "new")
	});
}
function EmpFields(props) {
	const [memberId, setMember] = (0, import_react.useState)(props.member0);
	const [category, setCat] = (0, import_react.useState)(props.cat0);
	const [base, setBase] = (0, import_react.useState)(props.base0);
	const [days, setDays] = (0, import_react.useState)(props.days0);
	const [hours, setHours] = (0, import_react.useState)(props.hours0);
	const [empType, setType] = (0, import_react.useState)(props.type0);
	const [nominal, setNom] = (0, import_react.useState)(props.nom0);
	const [note, setNote] = (0, import_react.useState)(props.note0);
	const [err, setErr] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		props.showMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Pilih Karyawan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
				value: memberId,
				onChange: setMember,
				options: props.members,
				placeholder: "--- Pilih Karyawan ---"
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Kategori Karyawan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: category,
				onChange: (v) => setCat(v),
				options: [{
					value: "",
					label: "Pilih"
				}, ...CATS.map((c) => ({
					value: c,
					label: c
				}))]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Gaji Pokok (Bulanan)",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: base,
				onChange: setBase
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Hari Kerja/Bulan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: days,
				onChange: setDays,
				placeholder: "Contoh: 25"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Jam Kerja/Hari",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: hours,
				onChange: setHours,
				placeholder: "Contoh: 8"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Tipe Karyawan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: empType,
				onChange: (v) => setType(v),
				options: TYPES.map((t) => ({
					value: t,
					label: t
				}))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
			label: "Nominal",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: nominal,
				onChange: setNom
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hint",
				children: "Per Jam"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Catatan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: note,
				onChange: setNote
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
				if (props.showMember && !memberId) {
					setErr("Pilih karyawan.");
					return;
				}
				if (!category) {
					setErr("Pilih kategori.");
					return;
				}
				props.onSave({
					memberId,
					category,
					baseSalary: parseMoney(base),
					workDays: Number(days) || 0,
					hoursPerDay: Number(hours) || 0,
					empType,
					nominal: parseMoney(nominal),
					note
				});
			},
			children: "Simpan"
		})
	] });
}
function SortEmployees({ open, projectId, onClose, onSave }) {
	const data = useEproyek();
	const base = projectAssignments(data, projectId);
	const [ids, setIds] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (open) setIds(projectAssignments(useEproyek.getState(), projectId).map((a) => a.id));
	}, [open, projectId]);
	function move(from, to) {
		if (to < 0 || to >= ids.length) return;
		const next = [...ids];
		const [it] = next.splice(from, 1);
		next.splice(to, 0, it);
		setIds(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open,
		title: "Mengurutkan Data Karyawan",
		onClose,
		children: [ids.map((id, i) => {
			const a = base.find((x) => x.id === id);
			const m = a ? memberById(data, a.memberId) : void 0;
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
							m?.name,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hint",
								children: ["id: ", id]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-plain",
						type: "button",
						onClick: () => move(i, i - 1),
						children: "↑"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-plain",
						type: "button",
						onClick: () => move(i, i + 1),
						children: "↓"
					})
				]
			}, id);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-indigo btn-block",
			type: "button",
			onClick: () => onSave(ids),
			children: "Simpan Urutan"
		})]
	});
}
function TabAbsensi({ projectId }) {
	const data = useEproyek();
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const file = data.driveFiles.find((f) => f.projectId === projectId && f.kind === "absensi");
	const rows = projectAttendance(data, projectId).filter((r) => inRange(r.date, from, to));
	const total = rows.reduce((s, r) => s + r.totalGaji, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sum-box",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "k",
				children: "Total Gaji"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: total })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel",
			style: { margin: "10px 0" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google Drive Absensi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hint",
				children: file ? `${file.name} · ${file.status} · ${fmtDate(file.syncedAt)} · ${file.size}` : "Belum ada file"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "filters",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Dari",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: from,
						onChange: setFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sampai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: to,
						onChange: setTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-ghost",
					type: "button",
					onClick: () => {
						setFrom("");
						setTo("");
					},
					children: "Reset"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "no",
					header: "NO",
					render: (_r, i) => i + 1
				},
				{
					key: "name",
					header: "NAMA TUKANG",
					render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-"
				},
				{
					key: "tol",
					header: "TOLERANSI",
					render: (r) => data.assignments.find((a) => a.id === r.assignmentId)?.tolerance ?? "-"
				},
				{
					key: "tol2",
					header: "TOLERANSI TAMBAHAN",
					render: (r) => data.assignments.find((a) => a.id === r.assignmentId)?.extraTolerance ?? "-"
				},
				{
					key: "st",
					header: "STATUS",
					render: (r) => r.status
				},
				{
					key: "nom",
					header: "NOMINAL",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.nominal })
				},
				{
					key: "gaji",
					header: "TOTAL GAJI",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.totalGaji })
				},
				{
					key: "hut",
					header: "TOTAL HUTANG",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.totalHutang })
				},
				{
					key: "sel",
					header: "SELISIH",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.totalGaji - r.totalHutang })
				},
				{
					key: "hadir",
					header: "KEHADIRAN",
					render: (r) => r.presence
				},
				{
					key: "aksi",
					header: "AKSI",
					render: () => "—"
				}
			],
			pageSizes: [
				25,
				50,
				100,
				200
			],
			defaultPageSize: 25,
			footer: "en",
			empty: "No data available in table",
			resetKey: from + to
		})
	] });
}
function TabItems({ projectId }) {
	const data = useEproyek();
	const save = useEproyek((s) => s.savePurchase);
	const remove = useEproyek((s) => s.deletePurchase);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [shopId, setShop] = (0, import_react.useState)("");
	const [diff, setDiff] = (0, import_react.useState)("all");
	const [add, setAdd] = (0, import_react.useState)(false);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)(null);
	const file = data.driveFiles.find((f) => f.projectId === projectId && f.kind === "item");
	const removeFile = useEproyek((s) => s.removeDriveFile);
	let rows = projectPurchases(data, projectId).filter((r) => inRange(r.date, from, to));
	if (shopId) rows = rows.filter((r) => r.shopId === shopId);
	if (diff === "ada") rows = rows.filter((r) => r.price !== r.basePrice);
	if (diff === "nol") rows = rows.filter((r) => r.price === r.basePrice);
	const total = rows.reduce((s, r) => s + r.price * r.qty, 0);
	const sel = rows.reduce((s, r) => s + (r.price - r.basePrice) * r.qty, 0);
	const cols = [
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "date",
			header: "TANGGAL",
			render: (r) => fmtDate(r.date)
		},
		{
			key: "shop",
			header: "NAMA TOKO",
			render: (r) => shopName(data, r.shopId)
		},
		{
			key: "item",
			header: "NAMA BARANG",
			render: (r) => goodsById(data, r.goodsId)?.name || "-"
		},
		{
			key: "base",
			header: "HARGA DASAR",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.basePrice })
		},
		{
			key: "price",
			header: "HARGA",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.price })
		},
		{
			key: "sel",
			header: "SELISIH",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: (r.price - r.basePrice) * r.qty })
		},
		{
			key: "qty",
			header: "QTY",
			render: (r) => r.qty
		},
		{
			key: "tot",
			header: "TOTAL",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.price * r.qty })
		},
		{
			key: "note",
			header: "CATATAN",
			render: (r) => r.note
		},
		{
			key: "op",
			header: "OPERATOR",
			render: (r) => r.operator
		},
		{
			key: "act",
			header: "ACTION",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "acts",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn blue",
						type: "button",
						"aria-label": "Gambar",
						onClick: () => setView(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn yellow",
						type: "button",
						"aria-label": "Edit",
						onClick: () => setEdit(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && remove(r.id)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel",
			style: { marginBottom: 10 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google Drive Item" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hint",
					children: file ? `${file.name} · ${file.status} · ${fmtDate(file.syncedAt)} · ${file.size}` : "Belum ada file"
				}),
				file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					style: { marginTop: 8 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn blue",
							type: "button",
							"aria-label": "Unduh",
							onClick: () => exp.pdf(file.name.replace(".xlsx", ".pdf"), file.name, rows.map((r) => goodsById(data, r.goodsId)?.name || "")),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Buka",
							onClick: () => toast(file.status === "uploaded" ? "File dibuka di Drive (demo)" : "Status file: failed"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { size: 14 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn red",
							type: "button",
							"aria-label": "Hapus file",
							onClick: () => removeFile(file.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
						})
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "filters",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Dari",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: from,
						onChange: setFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sampai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: to,
						onChange: setTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-ghost",
					type: "button",
					onClick: () => {
						setFrom("");
						setTo("");
					},
					children: "Reset"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn blue",
					type: "button",
					"aria-label": "PDF",
					onClick: () => exp.pdf("pembelian.pdf", "Pembelian", [`Total ${rp(total)}`]),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn green",
					type: "button",
					"aria-label": "Drive",
					onClick: () => exp.drive("Pembelian", `project-item-${projectId}.xlsx`, [[
						"Tanggal",
						"Barang",
						"Total"
					], ...rows.map((r) => [
						r.date,
						goodsById(data, r.goodsId)?.name || "",
						r.price * r.qty
					])]),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
					value: shopId,
					onChange: setShop,
					options: [{
						value: "",
						label: "Filter Toko"
					}, ...data.shops.filter((s) => !s.deletedAt).map((s) => ({
						value: s.id,
						label: s.name
					}))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
					value: diff,
					onChange: setDiff,
					options: [
						{
							value: "all",
							label: "Filter Selisih"
						},
						{
							value: "ada",
							label: "Ada Selisih"
						},
						{
							value: "nol",
							label: "Tanpa Selisih"
						}
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-cyan",
					type: "button",
					onClick: () => setAdd(true),
					children: "Tambah Data"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sum-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sum-box",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "Total Harga"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: total })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sum-box",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "Selisih"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sel })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: cols,
			pageSizes: [
				25,
				50,
				100
			],
			defaultPageSize: 25,
			footer: "en",
			empty: "No data available in table",
			resetKey: from + to + shopId + diff
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchaseModal, {
			open: add || !!edit,
			purchase: edit,
			projectId,
			operator: op,
			onClose: () => {
				setAdd(false);
				setEdit(null);
			},
			onSave: (row) => {
				save(row);
				toast("Pembelian disimpan");
				setAdd(false);
				setEdit(null);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open: !!view,
			title: "Gambar Barang",
			onClose: () => setView(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: view ? goodsById(data, view.goodsId)?.name : "" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hint",
					children: [
						view ? shopName(data, view.shopId) : "",
						" · ",
						view ? rp(view.price) : ""
					]
				})]
			})
		})
	] });
}
function PurchaseModal({ open, purchase, projectId, operator, onClose, onSave }) {
	const data = useEproyek();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		title: purchase ? "Edit Data Pembelian" : "Tambah Data Baru",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyFields, {
			date0: purchase?.date || todayISO(),
			shop0: purchase?.shopId || "",
			goods0: purchase?.goodsId || "",
			price0: purchase ? String(purchase.price) : "",
			qty0: purchase ? String(purchase.qty) : "",
			note0: purchase?.note || "",
			shops: data.shops.filter((s) => !s.deletedAt),
			goods: data.goods.filter((g) => !g.deletedAt),
			onSave: (v) => {
				const g = data.goods.find((x) => x.id === v.goodsId);
				onSave({
					id: purchase?.id,
					projectId,
					date: v.date,
					shopId: v.shopId,
					goodsId: v.goodsId,
					basePrice: g?.buyPrice || v.price,
					price: v.price,
					qty: v.qty,
					note: v.note,
					operator: purchase?.operator || operator
				});
			}
		}, purchase?.id || "new")
	});
}
function BuyFields(props) {
	const [date, setDate] = (0, import_react.useState)(props.date0);
	const [shopId, setShop] = (0, import_react.useState)(props.shop0);
	const [goodsId, setGoods] = (0, import_react.useState)(props.goods0);
	const [price, setPrice] = (0, import_react.useState)(props.price0);
	const [qty, setQty] = (0, import_react.useState)(props.qty0);
	const [note, setNote] = (0, import_react.useState)(props.note0);
	const opts = props.goods.filter((g) => g.shopId === shopId).map((g) => ({
		value: g.id,
		label: g.name
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Tanggal Transaksi",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				type: "date",
				value: date,
				onChange: setDate
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Toko",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: shopId,
				onChange: (v) => {
					setShop(v);
					setGoods("");
				},
				options: [{
					value: "",
					label: "-- Pilih Toko --"
				}, ...props.shops.map((s) => ({
					value: s.id,
					label: s.name
				}))]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Barang",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
				value: goodsId,
				onChange: setGoods,
				options: opts,
				placeholder: "--- Pilih Nama Toko Terlebih Dahulu ---"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Harga Bell",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: price,
				onChange: setPrice
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Qty",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: qty,
				onChange: setQty
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Catatan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: note,
				onChange: setNote
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => props.onSave({
				date,
				shopId,
				goodsId,
				price: parseMoney(price),
				qty: Number(qty) || 0,
				note
			}),
			children: "Simpan"
		})
	] });
}
function TabGaji({ projectId }) {
	const data = useEproyek();
	const save = useEproyek((s) => s.savePayroll);
	const remove = useEproyek((s) => s.deletePayroll);
	const toast = useUi((s) => s.toast);
	const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [tipe, setTipe] = (0, import_react.useState)("Semua");
	const [add, setAdd] = (0, import_react.useState)(false);
	const assigns = projectAssignments(data, projectId);
	let rows = projectPayroll(data, projectId).filter((r) => inRange(r.date, from, to));
	if (tipe !== "Semua") rows = rows.filter((r) => assigns.find((a) => a.id === r.assignmentId)?.empType === tipe);
	const sum = gajiSummary(rows);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sum-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "Total Gaji"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.gaji })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "Total Hutang"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.hutang })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "Selisih"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.selisih })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "filters",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Dari",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: from,
						onChange: setFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sampai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: to,
						onChange: setTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
					value: tipe,
					onChange: setTipe,
					options: [
						"Semua",
						"Borongan",
						"Bulanan",
						"Harian"
					].map((t) => ({
						value: t,
						label: t
					}))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-cyan",
					type: "button",
					onClick: () => setAdd(true),
					children: "Tambah Data"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "no",
					header: "NO",
					render: (_r, i) => i + 1
				},
				{
					key: "name",
					header: "NAMA TUKANG",
					render: (r) => {
						const a = assigns.find((x) => x.id === r.assignmentId);
						return a ? memberById(data, a.memberId)?.name || "-" : "-";
					}
				},
				{
					key: "tipe",
					header: "TIPE KARYAWAN",
					render: (r) => assigns.find((a) => a.id === r.assignmentId)?.empType || "-"
				},
				{
					key: "kat",
					header: "KATEGORI",
					render: (r) => assigns.find((a) => a.id === r.assignmentId)?.category || "-"
				},
				{
					key: "tol",
					header: "TOLERANSI",
					render: (r) => assigns.find((a) => a.id === r.assignmentId)?.tolerance ?? "-"
				},
				{
					key: "tol2",
					header: "TOLERANSI TAMBAHAN",
					render: (r) => assigns.find((a) => a.id === r.assignmentId)?.extraTolerance ?? "-"
				},
				{
					key: "addr",
					header: "ALAMAT",
					render: (r) => memberById(data, assigns.find((a) => a.id === r.assignmentId)?.memberId || "")?.address || "-"
				},
				{
					key: "gaji",
					header: "TOTAL GAJI",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.kind === "Gaji" ? r.amount : 0 })
				},
				{
					key: "hut",
					header: "TOTAL HUTANG",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.kind === "Hutang" ? r.amount : 0 })
				},
				{
					key: "sel",
					header: "SELISIH",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.kind === "Gaji" ? r.amount : -r.amount })
				},
				{
					key: "act",
					header: "ACTION",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && remove(r.id)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})
				}
			],
			pageSizes: [
				10,
				25,
				50
			],
			defaultPageSize: 10,
			footer: "en",
			empty: "No data available in table",
			resetKey: from + to + tipe
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GajiModal, {
			open: add,
			projectId,
			operator: op,
			onClose: () => setAdd(false),
			onSave: (row) => {
				save(row);
				toast("Gaji disimpan");
				setAdd(false);
			}
		})
	] });
}
function GajiModal({ open, projectId, operator, onClose, onSave }) {
	const data = useEproyek();
	const assigns = projectAssignments(data, projectId);
	const [date, setDate] = (0, import_react.useState)(todayISO());
	const [amount, setAmount] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("Gaji");
	const [method, setMethod] = (0, import_react.useState)("Cash");
	const [assignmentId, setA] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open,
		title: "Tambah Data Baru",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tanggal Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: date,
					onChange: setDate
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nominal",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: amount,
					onChange: setAmount
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Jenis Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
					value: kind,
					onChange: (v) => setKind(v),
					options: [{
						value: "Gaji",
						label: "Gaji"
					}, {
						value: "Hutang",
						label: "Hutang"
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Type Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
					value: method,
					onChange: (v) => setMethod(v),
					options: [{
						value: "Cash",
						label: "Cash"
					}, {
						value: "Transfer",
						label: "Transfer"
					}]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Tukang",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
					value: assignmentId,
					onChange: setA,
					placeholder: "Nama - Alamat",
					options: assigns.map((a) => ({
						value: a.id,
						label: assignmentLabel(data, a)
					}))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Catatan",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
					value: note,
					onChange: setNote
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green-d btn-block",
				type: "button",
				onClick: () => assignmentId && onSave({
					projectId,
					date,
					amount: parseMoney(amount),
					kind,
					method,
					assignmentId,
					note,
					operator
				}),
				children: "Simpan"
			})
		]
	});
}
function TabBiaya({ projectId }) {
	const data = useEproyek();
	const save = useEproyek((s) => s.saveCost);
	const remove = useEproyek((s) => s.deleteCost);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
	const [q, setQ] = (0, import_react.useState)("");
	const [add, setAdd] = (0, import_react.useState)(false);
	const rows = projectCosts(data, projectId).filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tool-row",
			style: { marginBottom: 8 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-cyan",
					type: "button",
					onClick: () => setAdd(true),
					children: "Tambah Data"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-blue",
					type: "button",
					onClick: () => exp.pdf("biaya-lain.pdf", "Biaya Lain", rows.map((r) => `${r.name} ${r.cost * r.qty}`)),
					children: "Export"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green",
					type: "button",
					onClick: () => exp.drive("Biaya Lain", "biaya-lain.xlsx", [[
						"Tanggal",
						"Nama",
						"Total"
					], ...rows.map((r) => [
						r.date,
						r.name,
						r.cost * r.qty
					])]),
					children: "Drive"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
			value: q,
			onChange: setQ,
			placeholder: "Search"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "no",
					header: "NO",
					render: (_r, i) => i + 1
				},
				{
					key: "date",
					header: "TANGGAL",
					render: (r) => fmtDate(r.date)
				},
				{
					key: "name",
					header: "NAMA TRANSAKSI",
					render: (r) => r.name
				},
				{
					key: "cost",
					header: "BIAYA",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.cost })
				},
				{
					key: "qty",
					header: "QTY",
					render: (r) => r.qty
				},
				{
					key: "tot",
					header: "TOTAL",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.cost * r.qty })
				},
				{
					key: "note",
					header: "CATATAN",
					render: (r) => r.note
				},
				{
					key: "act",
					header: "ACTION",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && remove(r.id)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})
				}
			],
			pageSizes: [
				10,
				25,
				50,
				100
			],
			defaultPageSize: 25,
			footer: "en",
			empty: "No data available in table",
			resetKey: q
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CostModal, {
			open: add,
			onClose: () => setAdd(false),
			onSave: (v) => {
				save({
					...v,
					projectId,
					operator: op
				});
				toast("Biaya disimpan");
				setAdd(false);
			}
		})
	] });
}
function CostModal({ open, onClose, onSave }) {
	const [date, setDate] = (0, import_react.useState)(`${todayISO()}T08:00`);
	const [name, setName] = (0, import_react.useState)("");
	const [cost, setCost] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)("1");
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open,
		title: "Tambah Data",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tanggal Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control",
					type: "datetime-local",
					value: date,
					onChange: (e) => setDate(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama Transaksi",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: setName
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Biaya",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: cost,
					onChange: setCost
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Qty",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: qty,
					onChange: setQty
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Catatan",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
					value: note,
					onChange: setNote
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green-d btn-block",
				type: "button",
				onClick: () => name && onSave({
					date,
					name,
					cost: parseMoney(cost),
					qty: Number(qty) || 0,
					note
				}),
				children: "Simpan"
			})
		]
	});
}
function TabNota({ projectId }) {
	const notas = useEproyek((s) => s.notas).filter((n) => n.projectId === projectId && !n.deletedAt);
	const save = useEproyek((s) => s.saveNota);
	const remove = useEproyek((s) => s.deleteNota);
	const toast = useUi((s) => s.toast);
	const [add, setAdd] = (0, import_react.useState)(false);
	const [file, setFile] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel-h",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Data Nota" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hint",
				children: "Berikut adalah data nota"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-cyan",
				type: "button",
				onClick: () => setAdd(true),
				children: "Tambah Nota"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "gallery",
			children: notas.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: n.image,
					alt: n.note || "nota"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "note-cap",
					children: [
						n.note,
						" · ",
						fmtDate(n.date)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn red",
					type: "button",
					"aria-label": "Hapus",
					onClick: () => void confirmDelete().then((ok) => ok && remove(n.id)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
				})
			] }, n.id))
		}),
		notas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "empty",
			children: "Belum ada nota."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			open: add,
			title: "Tambah Data Nota",
			onClose: () => setAdd(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Input Nota",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control",
						type: "file",
						accept: "image/*",
						onChange: (e) => setFile(e.target.files?.[0] || null)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Catatan",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
						value: note,
						onChange: setNote
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green-d btn-block",
					type: "button",
					onClick: () => {
						if (!file) {
							toast("Pilih gambar nota");
							return;
						}
						readImageFile(file).then((image) => {
							save({
								projectId,
								image,
								note,
								date: todayISO()
							});
							toast("Nota disimpan");
							setAdd(false);
							setNote("");
							setFile(null);
						});
					},
					children: "Simpan"
				})
			]
		})
	] });
}
function TabInv({ projectId }) {
	const data = useEproyek();
	const save = useEproyek((s) => s.saveInventory);
	const remove = useEproyek((s) => s.deleteInventory);
	const addPhoto = useEproyek((s) => s.addInventoryPhoto);
	const exp = useExports();
	const toast = useUi((s) => s.toast);
	const [add, setAdd] = (0, import_react.useState)(false);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [photoId, setPhotoId] = (0, import_react.useState)(null);
	const rows = data.inventories.filter((r) => r.projectId === projectId && !r.deletedAt);
	const edit = rows.find((r) => r.id === editId) || null;
	const photo = data.inventories.find((r) => r.id === photoId) || null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tool-row",
			style: { marginBottom: 8 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-cyan",
				type: "button",
				onClick: () => setAdd(true),
				children: "Tambah Data"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green",
				type: "button",
				onClick: () => exp.drive("Inventaris Project", "inventaris-project.xlsx", [[
					"Tanggal",
					"Barang",
					"Jumlah"
				], ...rows.map((r) => [
					r.date,
					r.name,
					r.qty
				])]),
				children: "Drive"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "no",
					header: "NO",
					render: (_r, i) => i + 1
				},
				{
					key: "date",
					header: "TANGGAL",
					render: (r) => fmtDate(r.date)
				},
				{
					key: "name",
					header: "NAMA BARANG",
					render: (r) => r.name
				},
				{
					key: "qty",
					header: "JUMLAH",
					render: (r) => r.qty
				},
				{
					key: "cond",
					header: "KONDISI",
					render: (r) => r.condition
				},
				{
					key: "note",
					header: "CATATAN",
					render: (r) => r.note
				},
				{
					key: "act",
					header: "ACTION",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "acts",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn green",
								type: "button",
								"aria-label": "Foto",
								onClick: () => setPhotoId(r.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn blue",
								type: "button",
								"aria-label": "Edit",
								onClick: () => setEditId(r.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn red",
								type: "button",
								"aria-label": "Hapus",
								onClick: () => void confirmDelete().then((ok) => ok && remove(r.id)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
							})
						]
					})
				}
			],
			pageSizes: [
				10,
				25,
				50
			],
			defaultPageSize: 10,
			footer: "en",
			empty: "No data available in table"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InventoryForm, {
			open: add || !!edit,
			title: edit ? "Edit Data Inventaris" : "Tambah Data Inventaris",
			initial: edit,
			projects: [],
			onClose: () => {
				setAdd(false);
				setEditId(null);
			},
			onSave: (row) => {
				save({
					...row,
					projectId
				});
				toast("Inventaris disimpan");
				setAdd(false);
				setEditId(null);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open: !!photo,
			title: "List Data Foto",
			onClose: () => setPhotoId(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoAdd, {
				onSave: (image, note) => photo && addPhoto(photo.id, image, note),
				photos: photo?.photos || []
			})
		})
	] });
}
function PhotoAdd({ photos, onSave }) {
	const toast = useUi((s) => s.toast);
	const [note, setNote] = (0, import_react.useState)("");
	const [file, setFile] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Input Foto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "control",
				type: "file",
				accept: "image/*",
				onChange: (e) => setFile(e.target.files?.[0] || null)
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Catatan Foto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: note,
				onChange: setNote
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => {
				if (!file) return;
				readImageFile(file).then((image) => {
					onSave(image, note);
					toast("Foto disimpan");
					setNote("");
				});
			},
			children: "Simpan"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "gallery",
			children: photos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: p.image,
				alt: p.note || "foto"
			}, p.id))
		}),
		photos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "empty",
			children: "Tidak ada foto yang tersimpan"
		}) : null
	] });
}
function TabOut({ projectId, budget }) {
	const data = useEproyek();
	const spend = spendOf(data, projectId);
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)(null);
	const rows = [
		{
			name: "Barang",
			total: spend.barang
		},
		{
			name: "Pengeluaran",
			total: spend.pengeluaran
		},
		{
			name: "Absensi",
			total: spend.absensi
		},
		{
			name: "Biaya Lain",
			total: spend.biaya
		},
		{
			name: "Overtime",
			total: spend.overtime
		}
	];
	const over = spend.total > budget;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "filters",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Dari",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: from,
						onChange: setFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Sampai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: to,
						onChange: setTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-ghost",
					type: "button",
					onClick: () => {
						setFrom("");
						setTo("");
					},
					children: "Reset"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sum-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "BUDGET PROYEK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: budget })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "TOTAL TERPAKAI"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: over ? "neg" : void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: spend.total })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sum-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "SISA BUDGET"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: budget - spend.total })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "kat",
					header: "KATEGORI",
					render: (r) => r.name
				},
				{
					key: "tot",
					header: "TOTAL",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.total })
				},
				{
					key: "act",
					header: "ACTION",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-blue",
						type: "button",
						onClick: () => setCat(r.name),
						children: "Detail"
					})
				}
			],
			pageSizes: [10, 25],
			defaultPageSize: 10,
			footer: "en",
			empty: "No data available in table"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutModal, {
			projectId,
			cat,
			from,
			to,
			onClose: () => setCat(null)
		})
	] });
}
function OutModal({ projectId, cat, from, to, onClose }) {
	const data = useEproyek();
	const toast = useUi((s) => s.toast);
	const removePurchase = useEproyek((s) => s.deletePurchase);
	const purchases = projectPurchases(data, projectId).filter((r) => inRange(r.date, from, to));
	const payroll = projectPayroll(data, projectId).filter((r) => r.kind === "Gaji" && inRange(r.date, from, to));
	const absensi = projectAttendance(data, projectId).filter((r) => inRange(r.date, from, to));
	const biaya = projectCosts(data, projectId).filter((r) => inRange(r.date, from, to));
	const ots = projectOvertime(data, projectId).filter((r) => inRange(r.date, from, to));
	let rows = [];
	if (cat === "Barang") rows = purchases.map((r) => ({
		date: r.date,
		name: goodsById(data, r.goodsId)?.name || "-",
		kategori: shopName(data, r.shopId),
		qty: r.qty,
		harga: r.price,
		total: r.price * r.qty,
		note: r.note,
		operator: r.operator,
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "icon-btn red",
			type: "button",
			"aria-label": "Hapus",
			onClick: () => void confirmDelete().then((ok) => ok && removePurchase(r.id)),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
		})
	}));
	else if (cat === "Pengeluaran") rows = payroll.map((r) => ({
		date: r.date,
		name: memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-",
		kategori: r.method,
		qty: 1,
		harga: r.amount,
		total: r.amount,
		note: r.note,
		operator: r.operator,
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "icon-btn yellow",
			type: "button",
			"aria-label": "Kunci",
			onClick: () => toast(`Transaksi terkunci: ${r.method} · ${r.operator}`),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { size: 14 })
		})
	}));
	else if (cat === "Absensi") rows = absensi.map((r) => ({
		date: r.date,
		name: memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-",
		kategori: "From APP Absen",
		qty: 1,
		harga: r.nominal,
		total: r.totalGaji,
		note: r.status,
		operator: "-"
	}));
	else if (cat === "Biaya Lain") rows = biaya.map((r) => ({
		date: r.date,
		name: r.name,
		kategori: "Biaya Lain",
		qty: r.qty,
		harga: r.cost,
		total: r.cost * r.qty,
		note: r.note,
		operator: r.operator
	}));
	else if (cat === "Overtime") rows = ots.map((r) => ({
		date: r.date,
		name: r.name,
		kategori: "From APP Absen",
		qty: r.qty,
		harga: r.price,
		total: r.price * r.qty,
		note: r.note,
		operator: r.operator || "-"
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open: !!cat,
		title: cat || "",
		onClose,
		wide: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			rows,
			columns: [
				{
					key: "date",
					header: "Tanggal",
					render: (r) => fmtDate(r.date)
				},
				{
					key: "name",
					header: "Nama",
					render: (r) => r.name
				},
				{
					key: "kat",
					header: "Kategori",
					render: (r) => r.kategori
				},
				{
					key: "qty",
					header: "Qty",
					render: (r) => r.qty
				},
				{
					key: "harga",
					header: "Harga",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.harga })
				},
				{
					key: "tot",
					header: "Total",
					align: "right",
					render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.total })
				},
				{
					key: "note",
					header: "Catatan",
					render: (r) => r.note
				},
				{
					key: "op",
					header: "Operator",
					render: (r) => r.operator
				},
				{
					key: "act",
					header: "ACTION",
					render: (r) => r.action || "—"
				}
			],
			pageSizes: [50, 100],
			defaultPageSize: 50,
			footer: "en",
			empty: "No data available in table"
		})
	});
}
function SpecialPage() {
	const head = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) }).split("&")[0];
	if (head.endsWith("/wallet-act")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletActPage, {});
	if (head.endsWith("/project-details")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectDetailPage, {});
	if (head.endsWith("/wallet")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletDetailPage, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel",
		children: "Halaman tidak ditemukan."
	});
}
//#endregion
export { SpecialPage as component };
