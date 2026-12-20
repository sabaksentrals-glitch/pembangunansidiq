import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as HardDrive, W as FileDown, c as Trash2, m as RefreshCw, nt as Check, o as Unplug } from "../_libs/lucide-react.mjs";
import { C as inRange, D as todayISO, G as shopName, M as goodsById, O as alive, P as memberById, R as projectName, S as fmtDateTime, d as TextInput, f as confirmDelete, g as useEproyek, h as useUi, m as useTitle, n as DataTable, o as Money, p as useGo, r as Field, u as TextArea, x as fmtDate } from "./router-CkP9cQDb.mjs";
import { t as useExports } from "./export-actions-DFwVNRCh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/config-pages-Dj77KS1c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReportPage() {
	useTitle("Laporan | eProyek");
	const go = useGo();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [from, setFrom] = (0, import_react.useState)(todayISO());
	const [to, setTo] = (0, import_react.useState)(todayISO());
	const [shown, setShown] = (0, import_react.useState)(false);
	const rows = useEproyek((s) => s.tombstones).filter((t) => inRange(t.deletedAt, from, to));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Laporan"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data laporan yang ada di eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "report-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: `choice${open ? " on" : ""}`,
				type: "button",
				onClick: () => setOpen((v) => !v),
				children: ["Laporan Data Dihapus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-btn red",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "choice",
				type: "button",
				onClick: () => go("/verification"),
				children: ["Data Verifikasi", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-btn green",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 })
				})]
			})]
		}),
		open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "filters",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Tanggal Mulai",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								type: "date",
								value: from,
								onChange: setFrom
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Tanggal Akhir",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								type: "date",
								value: to,
								onChange: setTo
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn btn-indigo",
							type: "button",
							onClick: () => setShown(true),
							children: "Cari Data"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Detail Data" }),
				shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows,
					columns: [
						{
							key: "no",
							header: "NO",
							render: (_r, i) => i + 1
						},
						{
							key: "waktu",
							header: "WAKTU",
							render: (r) => fmtDateTime(r.deletedAt)
						},
						{
							key: "ent",
							header: "DATA",
							render: (r) => r.entity
						},
						{
							key: "label",
							header: "NAMA",
							render: (r) => r.label
						},
						{
							key: "det",
							header: "DETAIL",
							render: (r) => r.detail
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data dihapus pada rentang ini.",
					resetKey: from + to + String(shown)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "empty",
					children: "Pilih rentang lalu tekan Cari Data."
				})
			]
		}) : null
	] });
}
function VerificationPage() {
	useTitle("Verifikasi | eProyek");
	const data = useEproyek();
	const [cat, setCat] = (0, import_react.useState)(null);
	const cards = [
		{
			id: "karyawan",
			label: "Data Karyawan"
		},
		{
			id: "barang",
			label: "Data Barang"
		},
		{
			id: "gaji",
			label: "Data Gaji"
		},
		{
			id: "nota",
			label: "Data Nota"
		},
		{
			id: "absensi",
			label: "Data Absensi"
		}
	];
	const karyawan = alive(data.assignments).filter((a) => a.pendingVerify);
	const barang = alive(data.goods).filter((g) => g.pendingVerify);
	const gaji = alive(data.payrolls).filter((p) => p.pendingVerify);
	const nota = alive(data.notas).filter((n) => n.pendingVerify);
	const absensi = alive(data.attendances).filter((a) => a.pendingVerify);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Verifikasi"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data verifikasi yang ada di eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "ver-grid",
			children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: `choice${cat === c.id ? " on" : ""}`,
				type: "button",
				onClick: () => setCat(c.id),
				children: [c.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-btn blue",
					children: c.label.slice(0, 1)
				})]
			}, c.id))
		}),
		cat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel-h",
					children: "Detail Data"
				}),
				cat === "karyawan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: karyawan,
					columns: [
						{
							key: "no",
							header: "NO",
							render: (_r, i) => i + 1
						},
						{
							key: "name",
							header: "NAMA",
							render: (r) => memberById(data, r.memberId)?.name || "-"
						},
						{
							key: "proj",
							header: "PROJECT",
							render: (r) => projectName(data, r.projectId)
						},
						{
							key: "kat",
							header: "KATEGORI",
							render: (r) => r.category
						},
						{
							key: "tipe",
							header: "TIPE",
							render: (r) => r.empType
						},
						{
							key: "nom",
							header: "NOMINAL",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.nominal })
						},
						{
							key: "wa",
							header: "WHATSAPP",
							render: (r) => memberById(data, r.memberId)?.whatsapp || "-"
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data."
				}) : null,
				cat === "barang" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: barang,
					columns: [
						{
							key: "no",
							header: "NO",
							render: (_r, i) => i + 1
						},
						{
							key: "toko",
							header: "TOKO",
							render: (r) => shopName(data, r.shopId)
						},
						{
							key: "name",
							header: "NAMA",
							render: (r) => r.name
						},
						{
							key: "uom",
							header: "SATUAN",
							render: (r) => r.uom
						},
						{
							key: "harga",
							header: "HARGA BELI",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.buyPrice })
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data."
				}) : null,
				cat === "gaji" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: gaji,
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
							key: "tukang",
							header: "TUKANG",
							render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-"
						},
						{
							key: "jenis",
							header: "JENIS",
							render: (r) => r.kind
						},
						{
							key: "nom",
							header: "NOMINAL",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.amount })
						},
						{
							key: "met",
							header: "METODE",
							render: (r) => r.method
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data."
				}) : null,
				cat === "nota" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: nota,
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
							key: "proj",
							header: "PROJECT",
							render: (r) => projectName(data, r.projectId)
						},
						{
							key: "note",
							header: "CATATAN",
							render: (r) => r.note
						},
						{
							key: "img",
							header: "GAMBAR",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: r.image,
								alt: "",
								style: {
									width: 64,
									height: 40,
									objectFit: "cover",
									borderRadius: 4
								}
							})
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data."
				}) : null,
				cat === "absensi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: absensi,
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
							key: "tukang",
							header: "TUKANG",
							render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-"
						},
						{
							key: "st",
							header: "STATUS",
							render: (r) => r.status
						},
						{
							key: "gaji",
							header: "TOTAL GAJI",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.totalGaji })
						},
						{
							key: "hadir",
							header: "KEHADIRAN",
							render: (r) => r.presence
						}
					],
					pageSizes: [
						10,
						25,
						50
					],
					defaultPageSize: 25,
					footer: "id",
					empty: "Tidak ada data."
				}) : null
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { display: "none" },
			children: goodsById(data, "")?.name
		})
	] });
}
function DrivePage() {
	useTitle("Google Drive | eProyek");
	const data = useEproyek();
	const connect = useEproyek((s) => s.connectDrive);
	const disconnect = useEproyek((s) => s.disconnectDrive);
	const saveRoot = useEproyek((s) => s.saveDriveRoot);
	const push = useEproyek((s) => s.pushDrive);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const [name, setName] = (0, import_react.useState)(data.drive.rootName);
	const [rootId, setRootId] = (0, import_react.useState)(data.drive.rootId);
	const d = data.drive;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Google Drive"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Hubungkan akun dan ekspor laporan eProyek."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tool-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn btn-blue",
						type: "button",
						onClick: () => exp.drive("Ringkasan", "eproyek-ringkasan.xlsx", [["Project", "Budget"], ...alive(data.projects).map((p) => [p.name, p.budget])]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 }), " Export XLSX"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-ghost",
						type: "button",
						onClick: () => toast(d.connected ? "Koneksi Google Drive aktif" : "Belum terhubung"),
						children: "Check Status"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn btn-red",
						type: "button",
						onClick: () => {
							disconnect();
							toast("Drive diputus");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unplug, { size: 14 }), " Disconnect"]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Status OAuth"
					}),
					!d.connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-indigo",
						type: "button",
						onClick: () => {
							connect();
							toast("Akun Google terhubung (demo)");
						},
						children: "Hubungkan Akun Google"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "emp-meta",
						style: { marginTop: 10 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Terhubung: ", d.connected ? "Ya" : "Tidak"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Drive Enabled: ", d.enabled ? "Ya" : "Tidak"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Auth Mode: ", d.authMode] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Connected At: ", d.connectedAt ? fmtDateTime(d.connectedAt) : "-"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Connected By: ", d.connectedBy || "-"] })
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Root Folder"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Nama Root Folder",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: name,
							onChange: setName
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Root Folder ID",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: rootId,
							onChange: setRootId
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tool-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Simpan",
							onClick: () => {
								saveRoot(name, rootId);
								toast("Root folder disimpan");
							},
							children: "✓"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn blue",
							type: "button",
							"aria-label": "Folder",
							onClick: () => toast(name ? `Folder: ${name}` : "Nama folder kosong"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-h",
				children: ["History Google Drive ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn btn-ghost",
					type: "button",
					onClick: () => toast("Riwayat diperbarui"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 14 }), " Refresh"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: data.driveHistory,
				columns: [
					{
						key: "time",
						header: "Waktu",
						render: (r) => fmtDateTime(r.time)
					},
					{
						key: "type",
						header: "Tipe",
						render: (r) => r.type
					},
					{
						key: "file",
						header: "File/Report",
						render: (r) => r.file
					},
					{
						key: "feat",
						header: "Feature",
						render: (r) => r.feature
					},
					{
						key: "st",
						header: "Status",
						render: (r) => r.status
					},
					{
						key: "user",
						header: "User",
						render: (r) => r.user
					},
					{
						key: "link",
						header: "Link",
						render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn btn-ghost",
							type: "button",
							onClick: () => toast(`Buka ${r.file}`),
							children: "Buka"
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
				empty: "Belum ada riwayat."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { display: "none" },
			children: String(push.name)
		})
	] });
}
function WhatsappPage() {
	useTitle("WhatsApp Notification | eProyek");
	const data = useEproyek();
	const saveWa = useEproyek((s) => s.saveWa);
	const connect = useEproyek((s) => s.connectWa);
	const add = useEproyek((s) => s.addRecipient);
	const remove = useEproyek((s) => s.removeRecipient);
	const send = useEproyek((s) => s.sendWaTest);
	const toast = useUi((s) => s.toast);
	const [phone, setPhone] = (0, import_react.useState)(data.wa.phone);
	const [active, setActive] = (0, import_react.useState)(data.wa.active);
	const [events, setEvents] = (0, import_react.useState)(data.wa.events);
	const [name, setName] = (0, import_react.useState)("");
	const [rcp, setRcp] = (0, import_react.useState)("");
	const [msg, setMsg] = (0, import_react.useState)(`Informasi eProject\n\nEvent : Test WhatsApp Notification\nWaktu : ${fmtDateTime((/* @__PURE__ */ new Date()).toISOString())}`);
	const wa = data.wa;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "WhatsApp Notification"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Kirim notifikasi event eProject ke server WhatsApp yang sudah tersedia."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Koneksi WhatsApp"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						style: { marginBottom: 10 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									justifyContent: "space-between",
									gap: 8,
									flexWrap: "wrap"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Status Akun WhatsApp" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hint",
									children: wa.connected ? "Account tersambung." : "Account belum tersambung."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn btn-green",
									type: "button",
									onClick: () => {
										if (!phone.trim()) {
											toast("Isi nomor WhatsApp login");
											return;
										}
										connect(phone.trim());
										toast("Akun WA tersambung (demo)");
									},
									children: "Sambungkan Akun WA"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Nomor WhatsApp Login",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
									value: phone,
									onChange: setPhone,
									placeholder: "Contoh: 081234567890"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hint",
								children: "Nomor yang akan login ke WhatsApp server. Format 08..., 62..., atau +62... diterima."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tool-row",
						style: { margin: "8px 0" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `switch${active ? " on" : ""}`,
							onClick: () => setActive((v) => !v),
							"aria-label": "Aktif",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Aktif" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "k",
						children: "Event Notifikasi"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "two",
						children: [
							["driveOk", "Drive export berhasil"],
							["driveFail", "Drive export gagal"],
							["absensi", "Absensi baru"],
							["wallet", "Transaksi wallet baru"],
							["gaji", "Gaji diperbarui"]
						].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "checkline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: events[key],
								onChange: (e) => setEvents({
									...events,
									[key]: e.target.checked
								})
							}), label]
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-indigo",
						type: "button",
						style: { marginTop: 12 },
						onClick: () => {
							saveWa({
								...wa,
								phone,
								active,
								events
							});
							toast("Pengaturan disimpan");
						},
						children: "Simpan Pengaturan"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Penerima Notifikasi"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tool-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								placeholder: "Nama penerima",
								value: name,
								onChange: (e) => setName(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								placeholder: "081234567890",
								value: rcp,
								onChange: (e) => setRcp(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn btn-indigo",
								type: "button",
								onClick: () => {
									if (!name.trim() || !rcp.trim()) {
										toast("Nama dan nomor wajib diisi");
										return;
									}
									add(name.trim(), rcp.trim());
									setName("");
									setRcp("");
								},
								children: "+"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: data.waRecipients,
						columns: [
							{
								key: "name",
								header: "Nama",
								render: (r) => r.name
							},
							{
								key: "no",
								header: "Nomor",
								render: (r) => r.phone
							},
							{
								key: "st",
								header: "Status",
								render: () => wa.connected ? "Siap" : "Menunggu"
							},
							{
								key: "aksi",
								header: "Aksi",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "icon-btn red",
									type: "button",
									"aria-label": "Hapus",
									onClick: () => void confirmDelete().then((ok) => ok && remove(r.id)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
								})
							}
						],
						pageSizes: [10, 25],
						defaultPageSize: 10,
						footer: "en",
						empty: "Belum ada penerima."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				style: { marginTop: 12 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Test Kirim WhatsApp"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Pesan Test",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
							value: msg,
							onChange: setMsg
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "btn btn-green",
						type: "button",
						onClick: () => {
							send(msg);
							toast("Test masuk ke riwayat");
						},
						children: "Kirim Test"
					})
				]
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel-h",
				children: "Riwayat Pengiriman"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows: data.waLogs,
				columns: [
					{
						key: "time",
						header: "Waktu",
						render: (r) => fmtDateTime(r.time)
					},
					{
						key: "ev",
						header: "Event",
						render: (r) => r.event
					},
					{
						key: "st",
						header: "Status",
						render: (r) => r.status
					},
					{
						key: "at",
						header: "Attempt",
						render: (r) => r.attempt
					},
					{
						key: "res",
						header: "Response",
						render: (r) => r.response
					},
					{
						key: "aksi",
						header: "Aksi",
						render: () => "—"
					}
				],
				pageSizes: [
					10,
					25,
					50
				],
				defaultPageSize: 10,
				footer: "en",
				empty: "Belum ada riwayat pengiriman."
			})]
		})
	] });
}
//#endregion
export { WhatsappPage as i, ReportPage as n, VerificationPage as r, DrivePage as t };
