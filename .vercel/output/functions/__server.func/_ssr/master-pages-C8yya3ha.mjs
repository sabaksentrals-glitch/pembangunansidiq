import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { I as HardDrive, W as FileDown, c as Trash2, q as DollarSign, rt as Camera, t as X, y as Pencil } from "../_libs/lucide-react.mjs";
import { D as todayISO, G as shopName, N as latestPrices, O as alive, R as projectName, T as readImageFile, U as roleLabel, a as Modal, c as SearchBox, d as TextInput, f as confirmDelete, g as useEproyek, h as useUi, m as useTitle, n as DataTable, o as Money, r as Field, s as NativeSelect, u as TextArea, w as parseMoney, x as fmtDate } from "./router-CkP9cQDb.mjs";
import { t as useExports } from "./export-actions-DFwVNRCh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/master-pages-C8yya3ha.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CONDITIONS = [
	"Baik",
	"Rusak",
	"Perlu Perbaikan",
	"Layak Pakai",
	"Tidak Ada"
];
function InventoryPage() {
	useTitle("Data Inventaris | eProyek");
	const data = useEproyek();
	const save = useEproyek((s) => s.saveInventory);
	const remove = useEproyek((s) => s.deleteInventory);
	const addPhoto = useEproyek((s) => s.addInventoryPhoto);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const [q, setQ] = (0, import_react.useState)("");
	const [projectId, setProjectId] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(null);
	const [photoFor, setPhotoFor] = (0, import_react.useState)(null);
	const projects = alive(data.projects);
	const rows = alive(data.inventories).filter((r) => {
		if (projectId && r.projectId !== projectId) return false;
		return `${r.name} ${r.note} ${projectName(data, r.projectId)}`.toLowerCase().includes(q.toLowerCase());
	});
	const cols = [
		{
			key: "ck",
			header: "",
			render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				"aria-label": "pilih"
			})
		},
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "date",
			header: "TANGGAL",
			sort: (r) => r.date,
			render: (r) => fmtDate(r.date)
		},
		{
			key: "project",
			header: "PROJECT",
			sort: (r) => projectName(data, r.projectId),
			render: (r) => projectName(data, r.projectId)
		},
		{
			key: "name",
			header: "NAMA BARANG",
			sort: (r) => r.name,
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
			render: (r) => r.note || "-"
		},
		{
			key: "act",
			header: "ACTIONS",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "acts",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn green",
						type: "button",
						"aria-label": "Foto",
						onClick: () => setPhotoFor(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn blue",
						type: "button",
						"aria-label": "Edit",
						onClick: () => setOpen(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Inventaris dihapus"))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Data Inventaris dari Semua Project"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data inventaris dari setiap project yang ada di eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
						value: q,
						onChange: setQ,
						placeholder: "Cari Barang..."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
						value: projectId,
						onChange: setProjectId,
						options: [{
							value: "",
							label: "Filter By: Project"
						}, ...projects.map((p) => ({
							value: p.id,
							label: p.name
						}))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn btn-cyan",
							type: "button",
							onClick: () => setOpen("add"),
							children: "Tambah Data"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn blue",
							type: "button",
							"aria-label": "PDF",
							onClick: () => exp.pdf("inventaris.pdf", "Inventaris", rows.map((r) => `${fmtDate(r.date)} ${r.name} ${r.qty}`)),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Drive",
							onClick: () => exp.drive("Inventaris", "inventaris.xlsx", [[
								"Tanggal",
								"Project",
								"Barang",
								"Jumlah",
								"Kondisi"
							], ...rows.map((r) => [
								r.date,
								projectName(data, r.projectId),
								r.name,
								r.qty,
								r.condition
							])]),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns: cols,
				pageSizes: [
					25,
					50,
					100,
					200
				],
				defaultPageSize: 25,
				footer: "id",
				empty: "No data available in table",
				resetKey: q + projectId
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InventoryForm, {
			open: open !== null,
			title: open === "add" || open === null ? "Tambah Data Inventory" : "Edit Data Inventaris",
			initial: open && open !== "add" ? open : null,
			projects: projects.map((p) => ({
				value: p.id,
				label: p.name
			})),
			withProject: true,
			onClose: () => setOpen(null),
			onSave: (row) => {
				save(row);
				toast("Inventaris disimpan");
				setOpen(null);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoModal, {
			row: photoFor,
			onClose: () => setPhotoFor(null),
			onSave: (image, note) => photoFor && addPhoto(photoFor.id, image, note)
		})
	] });
}
function InventoryForm({ open, title, initial, projects, withProject, onClose, onSave }) {
	const init = initial;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		title,
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormBody, {
			date0: init?.date || todayISO(),
			project0: init?.projectId || "",
			name0: init?.name || "",
			qty0: init?.qty || "",
			cond0: init?.condition || "",
			note0: init?.note || "",
			withProject: !!withProject,
			projects,
			err: "",
			onClose,
			onSubmit: (v) => {
				if (!v.name || !v.qty || !v.condition || withProject && !v.projectId) return;
				onSave({
					id: init?.id,
					...v
				});
			}
		}, `${open}-${init?.id || "new"}-${init?.name || ""}`)
	});
}
function FormBody(props) {
	const [date, setDate] = (0, import_react.useState)(props.date0 || todayISO());
	const [projectId, setProject] = (0, import_react.useState)(props.project0);
	const [name, setName] = (0, import_react.useState)(props.name0);
	const [qty, setQty] = (0, import_react.useState)(props.qty0);
	const [condition, setCond] = (0, import_react.useState)(props.cond0);
	const [note, setNote] = (0, import_react.useState)(props.note0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Tanggal Transaksi",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				type: "date",
				value: date,
				onChange: setDate
			})
		}),
		props.withProject ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Project",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: projectId,
				onChange: setProject,
				options: [{
					value: "",
					label: "-- Pilih Proyek --"
				}, ...props.projects]
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Barang",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: name,
				onChange: setName,
				placeholder: "Tuliskan Nama Barang"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Jumlah Barang",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: qty,
				onChange: setQty,
				placeholder: "Tuliskan Jumlah Barang"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Kondisi",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: condition,
				onChange: setCond,
				options: [{
					value: "",
					label: "-- Pilih Kondisi Barang --"
				}, ...CONDITIONS.map((c) => ({
					value: c,
					label: c
				}))]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Catatan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: note,
				onChange: setNote,
				placeholder: "Tuliskan Catatan"
			})
		}),
		props.err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "err",
			children: props.err
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => props.onSubmit({
				date,
				projectId,
				name: name.trim(),
				qty,
				condition,
				note
			}),
			children: "Simpan"
		})
	] });
}
function PhotoModal({ row, onClose, onSave }) {
	const toast = useUi((s) => s.toast);
	const [note, setNote] = (0, import_react.useState)("");
	const [file, setFile] = (0, import_react.useState)(null);
	const live = useEproyek((s) => s.inventories.find((i) => i.id === row?.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open: !!row,
		title: "List Data Foto",
		onClose,
		children: [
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
					onChange: setNote,
					placeholder: "Catatan foto"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green-d btn-block",
				type: "button",
				onClick: () => {
					if (!file) {
						toast("Pilih foto terlebih dahulu");
						return;
					}
					readImageFile(file).then((image) => {
						onSave(image, note);
						setNote("");
						setFile(null);
						toast("Foto disimpan");
					});
				},
				children: "Simpan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "gallery",
				children: (live?.photos.length ? live.photos : []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.image,
					alt: p.note || "foto"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "note-cap",
					children: p.note || "-"
				})] }, p.id))
			}),
			!live?.photos.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "empty",
				children: "Tidak ada foto yang tersimpan"
			}) : null
		]
	});
}
function ItemPage() {
	useTitle("Data Barang | eProyek");
	const data = useEproyek();
	const save = useEproyek((s) => s.saveGoods);
	const updatePrice = useEproyek((s) => s.updateGoodsPrice);
	const remove = useEproyek((s) => s.deleteGoods);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const shops = alive(data.shops);
	const [q, setQ] = (0, import_react.useState)("");
	const [shopId, setShop] = (0, import_react.useState)("");
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)({
		shopId: "",
		name: "",
		uom: "",
		price: ""
	});
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [price, setPrice] = (0, import_react.useState)(null);
	const rows = alive(data.goods).filter((g) => {
		if (shopId && g.shopId !== shopId) return false;
		return `${g.name} ${shopName(data, g.shopId)}`.toLowerCase().includes(q.toLowerCase());
	});
	const cols = [
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "shop",
			header: "NAMA TOKO",
			sort: (r) => shopName(data, r.shopId),
			render: (r) => shopName(data, r.shopId)
		},
		{
			key: "name",
			header: "NAMA BARANG",
			sort: (r) => r.name,
			render: (r) => r.name
		},
		{
			key: "uom",
			header: "SATUAN",
			render: (r) => r.uom
		},
		{
			key: "buy",
			header: "HARGA BELI",
			align: "right",
			sort: (r) => r.buyPrice,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: r.buyPrice })
		},
		{
			key: "hist",
			header: "3 HARGA TERBARU",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "prices",
				children: latestPrices(r).map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					fmtDate(h.date),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: h.price })
				] }, i))
			})
		},
		{
			key: "act",
			header: "ACTIONS",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "acts",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn blue",
						type: "button",
						"aria-label": "Edit",
						onClick: () => setEdit(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn yellow",
						type: "button",
						"aria-label": "Harga",
						onClick: () => setPrice(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Barang dihapus"))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Data Barang"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data barang yang ada di eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "table-tools",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tool-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
								value: q,
								onChange: setQ,
								placeholder: "Cari Barang..."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hint",
								children: "Filter By:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
								value: shopId,
								onChange: setShop,
								options: [{
									value: "",
									label: "Toko"
								}, ...shops.map((s) => ({
									value: s.id,
									label: s.name
								}))]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tool-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn btn-cyan",
								type: "button",
								onClick: () => setAdding(true),
								children: "Tambah Barang"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn blue",
								type: "button",
								"aria-label": "PDF",
								onClick: () => exp.pdf("barang.pdf", "Data Barang", rows.map((r) => `${r.name} ${r.buyPrice}`)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn green",
								type: "button",
								"aria-label": "Drive",
								onClick: () => exp.drive("Barang", "barang.xlsx", [[
									"Toko",
									"Barang",
									"Satuan",
									"Harga"
								], ...rows.map((r) => [
									shopName(data, r.shopId),
									r.name,
									r.uom,
									r.buyPrice
								])]),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
							})
						]
					})]
				}),
				adding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "table-tools",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "mini",
							value: draft.shopId,
							onChange: (e) => setDraft({
								...draft,
								shopId: e.target.value
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "-- Pilih Toko --"
							}), shops.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s.id,
								children: s.name
							}, s.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "mini",
							placeholder: "Nama Barang",
							value: draft.name,
							onChange: (e) => setDraft({
								...draft,
								name: e.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "mini",
							placeholder: "Satuan",
							value: draft.uom,
							onChange: (e) => setDraft({
								...draft,
								uom: e.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "mini",
							style: { textAlign: "right" },
							placeholder: "Harga Beli",
							value: draft.price,
							onChange: (e) => setDraft({
								...draft,
								price: e.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Simpan",
							onClick: () => {
								if (!draft.shopId || !draft.name || !draft.uom || parseMoney(draft.price) <= 0) {
									toast("Lengkapi toko, nama, satuan, dan harga");
									return;
								}
								save({
									shopId: draft.shopId,
									name: draft.name.trim(),
									uom: draft.uom.trim(),
									buyPrice: parseMoney(draft.price),
									priceDate: todayISO()
								});
								setAdding(false);
								setDraft({
									shopId: "",
									name: "",
									uom: "",
									price: ""
								});
								toast("Barang disimpan");
							},
							children: "✓"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn red",
							type: "button",
							"aria-label": "Batal",
							onClick: () => setAdding(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows,
					columns: cols,
					pageSizes: [
						25,
						50,
						100,
						200
					],
					defaultPageSize: 100,
					footer: "id",
					empty: "No data available in table",
					resetKey: q + shopId
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoodsEdit, {
			goods: edit,
			onClose: () => setEdit(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceModal, {
			goods: price,
			onClose: () => setPrice(null),
			onSave: (id, harga, date) => {
				updatePrice(id, harga, date);
				toast("Harga diperbarui");
				setPrice(null);
			}
		})
	] });
}
function GoodsEdit({ goods, onClose }) {
	const shops = alive(useEproyek((s) => s.shops));
	const save = useEproyek((s) => s.saveGoods);
	const toast = useUi((s) => s.toast);
	const [shopId, setShop] = (0, import_react.useState)(goods?.shopId || "");
	const [name, setName] = (0, import_react.useState)(goods?.name || "");
	const [price, setPrice] = (0, import_react.useState)(goods ? String(goods.buyPrice) : "");
	const [uom, setUom] = (0, import_react.useState)(goods?.uom || "");
	const [date, setDate] = (0, import_react.useState)(todayISO());
	const [err, setErr] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open: !!goods,
		title: "Edit Data Barang",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
				shopId0: goods?.shopId || shopId,
				name0: goods?.name || name,
				price0: goods ? String(goods.buyPrice) : price,
				uom0: goods?.uom || uom,
				shops: shops.map((s) => ({
					value: s.id,
					label: s.name
				})),
				oldPrice: goods?.buyPrice || 0,
				onSave: (v) => {
					if (!goods) return;
					if (v.buy !== goods.buyPrice && !v.date) {
						setErr("Wajib diisi jika harga beli berubah.");
						return;
					}
					save({
						id: goods.id,
						shopId: v.shopId,
						name: v.name,
						uom: v.uom,
						buyPrice: v.buy,
						priceDate: v.date
					});
					toast("Barang disimpan");
					onClose();
				}
			}, goods?.id || "x"),
			err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "err",
				children: err
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				style: { display: "none" },
				children: [
					date,
					setDate.name,
					setShop.name,
					setName.name,
					setPrice.name,
					setUom.name
				]
			})
		]
	});
}
function Editor({ shopId0, name0, price0, uom0, shops, oldPrice, onSave }) {
	const [shopId, setShop] = (0, import_react.useState)(shopId0);
	const [name, setName] = (0, import_react.useState)(name0);
	const [price, setPrice] = (0, import_react.useState)(price0);
	const [uom, setUom] = (0, import_react.useState)(uom0);
	const [date, setDate] = (0, import_react.useState)(todayISO());
	const buy = parseMoney(price);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Toko",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: shopId,
				onChange: setShop,
				options: shops
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Item",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: name,
				onChange: setName
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Harga Beli",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: price,
				onChange: setPrice
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Satuan",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: uom,
				onChange: setUom
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Tanggal Harga",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				type: "date",
				value: date,
				onChange: setDate
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hint",
			children: "Wajib diisi jika harga beli berubah."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => onSave({
				shopId,
				name: name.trim(),
				uom: uom.trim(),
				buy,
				date: buy !== oldPrice ? date : date
			}),
			children: "Simpan"
		})
	] });
}
function PriceModal({ goods, onClose, onSave }) {
	const [price, setPrice] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)(todayISO());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		open: !!goods,
		title: "Update Harga Barang",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				style: {
					background: "#1d4ed8",
					color: "white"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: goods?.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Harga saat ini: ", goods ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: goods.buyPrice }) : null] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Harga Baru",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: price,
					onChange: setPrice,
					placeholder: "Tuliskan Harga Baru"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tanggal Harga",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: date,
					onChange: setDate
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-indigo btn-block",
				type: "button",
				onClick: () => goods && parseMoney(price) > 0 && onSave(goods.id, parseMoney(price), date),
				children: "Update Harga"
			})
		]
	});
}
function StorePage() {
	useTitle("Data Toko | eProyek");
	const data = useEproyek();
	const save = useEproyek((s) => s.saveShop);
	const remove = useEproyek((s) => s.deleteShop);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const [q, setQ] = (0, import_react.useState)("");
	const [edit, setEdit] = (0, import_react.useState)(null);
	const rows = alive(data.shops).filter((s) => `${s.name} ${s.address} ${s.phone}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrudPage, {
		title: "Data Toko",
		sub: "Berikut adalah data toko yang ada di eProyek.",
		q,
		setQ,
		placeholder: "Cari Toko...",
		addLabel: "Tambah Toko",
		onAdd: () => setEdit("add"),
		onPdf: () => exp.pdf("toko.pdf", "Data Toko", rows.map((r) => r.name)),
		onDrive: () => exp.drive("Toko", "toko.xlsx", [[
			"Nama",
			"Alamat",
			"Kontak",
			"Telepon"
		], ...rows.map((r) => [
			r.name,
			r.address,
			r.contact,
			r.phone
		])]),
		rows,
		cols: [
			{
				key: "no",
				header: "NO",
				render: (_r, i) => i + 1
			},
			{
				key: "name",
				header: "NAMA TOKO",
				sort: (r) => r.name,
				render: (r) => r.name
			},
			{
				key: "addr",
				header: "ALAMAT",
				render: (r) => r.address
			},
			{
				key: "contact",
				header: "KONTAK",
				render: (r) => r.contact
			},
			{
				key: "phone",
				header: "TELEPON",
				render: (r) => r.phone
			},
			{
				key: "act",
				header: "ACTIONS",
				align: "right",
				render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "acts",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn yellow",
						type: "button",
						"aria-label": "Edit",
						onClick: () => setEdit(r),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Toko dihapus"))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					})]
				})
			}
		],
		pageSizes: [
			25,
			50,
			100
		],
		defaultPageSize: 50,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopForm, {
			shop: edit,
			onClose: () => setEdit(null),
			onSave: (row) => {
				save(row);
				toast("Toko disimpan");
				setEdit(null);
			}
		})
	});
}
function ShopForm({ shop, onClose, onSave }) {
	const init = shop && shop !== "add" ? shop : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open: !!shop,
		title: init ? "Edit Data Toko" : "Tambah Toko Baru",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopFields, {
			init,
			onSave
		}, init?.id || "new")
	});
}
function ShopFields({ init, onSave }) {
	const [name, setName] = (0, import_react.useState)(init?.name || "");
	const [address, setAddress] = (0, import_react.useState)(init?.address || "");
	const [contact, setContact] = (0, import_react.useState)(init?.contact || "");
	const [phone, setPhone] = (0, import_react.useState)(init?.phone || "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama Toko",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: name,
				onChange: setName
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Alamat",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: address,
				onChange: setAddress
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Kontak",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: contact,
				onChange: setContact
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Telepon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: phone,
				onChange: setPhone
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => name.trim() && onSave({
				id: init?.id,
				name: name.trim(),
				address,
				contact,
				phone
			}),
			children: "Simpan"
		})
	] });
}
function MembersPage() {
	useTitle("Data Anggota | eProyek");
	const data = useEproyek();
	const save = useEproyek((s) => s.saveMember);
	const remove = useEproyek((s) => s.deleteMember);
	const toast = useUi((s) => s.toast);
	const exp = useExports();
	const [q, setQ] = (0, import_react.useState)("");
	const [projectId, setProject] = (0, import_react.useState)("");
	const [edit, setEdit] = (0, import_react.useState)(null);
	const rows = alive(data.members).filter((m) => {
		if (projectId && m.projectId !== projectId) return false;
		return `${m.name} ${m.whatsapp} ${m.address}`.toLowerCase().includes(q.toLowerCase());
	});
	const cols = [
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "name",
			header: "NAMA",
			sort: (r) => r.name,
			render: (r) => r.name
		},
		{
			key: "project",
			header: "PROJECT",
			render: (r) => r.projectId ? projectName(data, r.projectId) : "-"
		},
		{
			key: "wa",
			header: "WHATSAPP",
			render: (r) => r.whatsapp
		},
		{
			key: "addr",
			header: "ALAMAT",
			render: (r) => r.address
		},
		{
			key: "note",
			header: "CATATAN",
			render: (r) => r.note || "-"
		},
		{
			key: "act",
			header: "ACTIONS",
			align: "right",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "acts",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn yellow",
					type: "button",
					"aria-label": "Edit",
					onClick: () => setEdit(r),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn red",
					type: "button",
					"aria-label": "Hapus",
					onClick: () => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Anggota dihapus"))),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
				})]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Data Anggota"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data anggota yang ada di eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
						value: q,
						onChange: setQ,
						placeholder: "Cari Anggota..."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
						value: projectId,
						onChange: setProject,
						options: [{
							value: "",
							label: "Filter By: Project"
						}, ...alive(data.projects).map((p) => ({
							value: p.id,
							label: p.name
						}))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn btn-cyan",
							type: "button",
							onClick: () => setEdit("add"),
							children: "Tambah Anggota"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn blue",
							type: "button",
							"aria-label": "PDF",
							onClick: () => exp.pdf("anggota.pdf", "Anggota", rows.map((r) => r.name)),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Drive",
							onClick: () => exp.drive("Anggota", "anggota.xlsx", [[
								"Nama",
								"WhatsApp",
								"Alamat"
							], ...rows.map((r) => [
								r.name,
								r.whatsapp,
								r.address
							])]),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns: cols,
				pageSizes: [
					25,
					50,
					100
				],
				defaultPageSize: 50,
				footer: "id",
				empty: "No data available in table",
				resetKey: q + projectId
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberForm, {
			member: edit,
			onClose: () => setEdit(null),
			onSave: (row) => {
				save(row);
				toast("Anggota disimpan");
				setEdit(null);
			}
		})
	] });
}
function MemberForm({ member, onClose, onSave }) {
	const init = member && member !== "add" ? member : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open: !!member,
		title: init ? "Edit Data Anggota" : "Tambah Anggota Baru",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberFields, {
			init,
			onSave
		}, init?.id || "new")
	});
}
function MemberFields({ init, onSave }) {
	const [name, setName] = (0, import_react.useState)(init?.name || "");
	const [whatsapp, setWa] = (0, import_react.useState)(init?.whatsapp || "");
	const [address, setAddress] = (0, import_react.useState)(init?.address || "");
	const [note, setNote] = (0, import_react.useState)(init?.note || "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Nama",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: name,
				onChange: setName,
				placeholder: "Tuliskan Nama Lengkap"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Whatsapp",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: whatsapp,
				onChange: setWa,
				placeholder: "Tuliskan Nomor Whatsapp"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Alamat",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
				value: address,
				onChange: setAddress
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
			onClick: () => name.trim() && onSave({
				id: init?.id,
				name: name.trim(),
				whatsapp,
				address,
				note
			}),
			children: "Simpan"
		})
	] });
}
function UsersPage() {
	useTitle("Data Users | eProyek");
	const data = useEproyek();
	const save = useEproyek((s) => s.saveUser);
	const remove = useEproyek((s) => s.deleteUser);
	const toast = useUi((s) => s.toast);
	const [q, setQ] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("");
	const [edit, setEdit] = (0, import_react.useState)(null);
	const rows = alive(data.users).filter((u) => {
		if (role && u.role !== role) return false;
		return `${u.username} ${u.phone}`.toLowerCase().includes(q.toLowerCase());
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Data Users"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Tetapkan dan kelola peran pengguna eProyek."
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hint",
							children: "Filter By:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
							value: role,
							onChange: setRole,
							options: [
								{
									value: "",
									label: "Semua"
								},
								{
									value: "admin",
									label: "Admin"
								},
								{
									value: "staff",
									label: "Staff"
								}
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
							value: q,
							onChange: setQ,
							placeholder: "Cari User..."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-cyan",
					type: "button",
					onClick: () => setEdit("add"),
					children: "Tambah User"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns: [
					{
						key: "no",
						header: "NO",
						render: (_r, i) => i + 1
					},
					{
						key: "user",
						header: "USERNAME",
						sort: (r) => r.username,
						render: (r) => r.username
					},
					{
						key: "phone",
						header: "TELEPON",
						render: (r) => r.phone
					},
					{
						key: "role",
						header: "HAK AKSES",
						render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `badge ${r.role === "admin" ? "badge-red" : "badge-green"}`,
							children: roleLabel(r.role)
						})
					},
					{
						key: "act",
						header: "ACTIONS",
						align: "right",
						render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "acts",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn yellow",
								type: "button",
								"aria-label": "Edit",
								onClick: () => setEdit(r),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn red",
								type: "button",
								"aria-label": "Hapus",
								onClick: () => void confirmDelete().then((ok) => {
									if (!ok) return;
									if (r.id === data.sessionUserId) {
										toast("Tidak bisa menghapus akun yang sedang login");
										return;
									}
									remove(r.id);
									toast("User dihapus");
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
							})]
						})
					}
				],
				pageSizes: [
					25,
					50,
					100
				],
				defaultPageSize: 25,
				footer: "id",
				empty: "No data available in table",
				resetKey: q + role
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserForm, {
			user: edit,
			onClose: () => setEdit(null),
			onSave: (row) => {
				save(row);
				toast("User disimpan");
				setEdit(null);
			}
		})
	] });
}
function UserForm({ user, onClose, onSave }) {
	const init = user && user !== "add" ? user : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open: !!user,
		title: init ? "Edit Data User" : "Tambah User Baru",
		onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserFields, {
			init,
			onSave
		}, init?.id || "new")
	});
}
function UserFields({ init, onSave }) {
	const [username, setUsername] = (0, import_react.useState)(init?.username || "");
	const [phone, setPhone] = (0, import_react.useState)(init?.phone || "");
	const [role, setRole] = (0, import_react.useState)(init?.role || "admin");
	const [password, setPassword] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Username",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "@" }),
				value: username,
				onChange: setUsername
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Telepon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				value: phone,
				onChange: setPhone
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Hak Akses",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
				value: role,
				onChange: (v) => setRole(v),
				options: [{
					value: "admin",
					label: "Administrator"
				}, {
					value: "staff",
					label: "Staff"
				}]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Password",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
				type: "password",
				value: password,
				onChange: setPassword
			})
		}),
		init ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "err",
			children: "Kosongkan Jika Tidak Ingin Merubah Password"
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn btn-green-d btn-block",
			type: "button",
			onClick: () => {
				if (!username.trim() || !init && !password) return;
				onSave({
					id: init?.id,
					username: username.trim(),
					phone,
					role,
					password
				});
			},
			children: "Simpan"
		})
	] });
}
function CrudPage({ title, sub, q, setQ, placeholder, addLabel, onAdd, onPdf, onDrive, rows, cols, pageSizes, defaultPageSize, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: sub
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "table-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "table-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					value: q,
					onChange: setQ,
					placeholder
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tool-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn btn-cyan",
							type: "button",
							onClick: onAdd,
							children: addLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn blue",
							type: "button",
							"aria-label": "PDF",
							onClick: onPdf,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "icon-btn green",
							type: "button",
							"aria-label": "Drive",
							onClick: onDrive,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				rows,
				columns: cols,
				pageSizes,
				defaultPageSize,
				footer: "id",
				empty: "No data available in table",
				resetKey: q
			})]
		}),
		children
	] });
}
//#endregion
export { StorePage as a, MembersPage as i, InventoryPage as n, UsersPage as o, ItemPage as r, InventoryForm as t };
