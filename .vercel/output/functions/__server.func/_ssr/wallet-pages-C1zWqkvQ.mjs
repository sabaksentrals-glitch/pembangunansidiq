import { i as __toESM } from "../_runtime.mjs";
import { p as useRouterState, q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Lock, I as HardDrive, W as FileDown, _ as Pin, c as Trash2, h as Plus, i as User, it as Calendar, y as Pencil } from "../_libs/lucide-react.mjs";
import { C as inRange, D as todayISO, E as rp, O as alive, Z as walletTx, a as Modal, d as TextInput, f as confirmDelete, g as useEproyek, h as useUi, l as Select2, m as useTitle, o as Money, p as useGo, q as sumTx, r as Field, s as NativeSelect, u as TextArea, w as parseMoney, x as fmtDate } from "./router-CkP9cQDb.mjs";
import { t as useExports } from "./export-actions-DFwVNRCh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/wallet-pages-C1zWqkvQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useSpecial() {
	const path = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) });
	const q = path.includes("&") ? new URLSearchParams(path.slice(path.indexOf("&") + 1)) : new URLSearchParams();
	return {
		path,
		head: path.split("&")[0],
		q
	};
}
function WalletStatisticPage() {
	useTitle("Statistik Dompet | eProyek");
	const data = useEproyek();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [draftFrom, setDraftFrom] = (0, import_react.useState)(todayISO());
	const [draftTo, setDraftTo] = (0, import_react.useState)(todayISO());
	const cards = alive(data.wallets).sort((a, b) => a.order - b.order || a.id - b.id).map((w) => {
		const rows = walletTx(data, w.id).filter((t) => inRange(t.date, from, to));
		const sum = sumTx(rows);
		const note = rows.find((t) => t.note)?.note || "-";
		return {
			w,
			...sum,
			note
		};
	});
	const all = cards.reduce((a, c) => ({
		pemasukan: a.pemasukan + c.pemasukan,
		pengeluaran: a.pengeluaran + c.pengeluaran,
		keuntungan: a.keuntungan + c.keuntungan
	}), {
		pemasukan: 0,
		pengeluaran: 0,
		keuntungan: 0
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Statistik Dompet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah ringkasan dompet yang ada di eProyek."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn btn-green",
				type: "button",
				onClick: () => setOpen(true),
				children: "Filter"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "PEMASUKAN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stat-num",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: all.pemasukan })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "PENGELUARAN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stat-num",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: all.pengeluaran })
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "profit-bar",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "KEUNTUNGAN" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: all.keuntungan }) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "dash-grid",
			children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: c.w.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sum-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "k",
								children: "Penjualan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: c.pemasukan })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "k",
								children: "Pengeluaran"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: c.pengeluaran })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "k",
								children: "Keuntungan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: c.keuntungan })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hint",
						children: ["Catatan: ", c.note]
					})
				]
			}, c.w.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			open,
			title: "Filter",
			onClose: () => setOpen(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal Mulai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: draftFrom,
						onChange: setDraftFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal Akhir",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: draftTo,
						onChange: setDraftTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green btn-block",
					type: "button",
					onClick: () => {
						setFrom(draftFrom);
						setTo(draftTo);
						setOpen(false);
					},
					children: "Cari Data"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-ghost btn-block",
					type: "button",
					onClick: () => {
						setFrom("");
						setTo("");
						setOpen(false);
					},
					children: "Reset"
				})
			]
		})
	] });
}
function WalletDetailPage() {
	const { q } = useSpecial();
	const id = Number(q.get("id"));
	const data = useEproyek();
	const wallet = data.wallets.find((w) => w.id === id && !w.deletedAt);
	useTitle(wallet ? `Dompet ${wallet.name} | eProyek` : "Dompet | eProyek");
	const go = useGo();
	const exp = useExports();
	const toast = useUi((s) => s.toast);
	const saveWallet = useEproyek((s) => s.saveWallet);
	const delWallet = useEproyek((s) => s.deleteWallet);
	const [filterOpen, setFilter] = (0, import_react.useState)(false);
	const [editOpen, setEdit] = (0, import_react.useState)(false);
	const [reportOpen, setReport] = (0, import_react.useState)(true);
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [order, setOrder] = (0, import_react.useState)("desc");
	const [dFrom, setDFrom] = (0, import_react.useState)(todayISO());
	const [dTo, setDTo] = (0, import_react.useState)(todayISO());
	const [dOrder, setDOrder] = (0, import_react.useState)("desc");
	const [name, setName] = (0, import_react.useState)(wallet?.name || "");
	const [pic, setPic] = (0, import_react.useState)(wallet?.picUserId || "");
	if (!wallet) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel",
		children: "Dompet tidak ditemukan."
	});
	const rows = walletTx(data, wallet.id).filter((t) => inRange(t.date, from, to));
	const sum = sumTx(rows);
	const days = group(rows, order);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "page-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: wallet.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "page-sub",
				children: "Berikut adalah data dompet yang ada di eProyek."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tool-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn blue",
						type: "button",
						"aria-label": "Filter",
						onClick: () => setFilter(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn yellow",
						type: "button",
						"aria-label": "Edit",
						onClick: () => {
							setName(wallet.name);
							setPic(wallet.picUserId);
							setEdit(true);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn red",
						type: "button",
						"aria-label": "Hapus",
						onClick: () => void confirmDelete("Hapus dompet ini?").then((ok) => {
							if (!ok) return;
							delWallet(wallet.id);
							toast("Dompet dihapus");
							go("/dashboard");
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn blue",
						type: "button",
						"aria-label": "PDF",
						onClick: () => exp.pdf(`dompet-${wallet.id}.pdf`, wallet.name, [
							`Pemasukan ${rp(sum.pemasukan)}`,
							`Pengeluaran ${rp(sum.pengeluaran)}`,
							`Keuntungan ${rp(sum.keuntungan)}`,
							...rows.map((t) => `${t.date} ${t.note} ${t.kind}`)
						]),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-btn green",
						type: "button",
						"aria-label": "Drive",
						onClick: () => exp.drive("Dompet", `${wallet.name}.xlsx`, [[
							"Tanggal",
							"Jenis",
							"Nominal",
							"Catatan"
						], ...rows.map((t) => [
							t.date,
							t.kind,
							t.kind === "in" ? t.income : t.expense,
							t.note
						])]),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { size: 14 })
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "PEMASUKAN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stat-num",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.pemasukan })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "k",
					children: "PENGELUARAN"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stat-num",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.pengeluaran })
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "profit-bar",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "KEUNTUNGAN" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: sum.keuntungan }) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "collapse-h",
				type: "button",
				onClick: () => setReport((v) => !v),
				children: ["Laporan Keuangan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reportOpen ? "▴" : "▾" })]
			}), reportOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [days.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "empty",
				children: "No data available in table"
			}) : null, days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "day-block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "day-h",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtDate(d.date) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: d.income - d.expense })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "day-cols",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Catatan" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Penjualan" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pengeluaran" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
						]
					}),
					d.rows.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "day-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t.note || "-",
								" ",
								!t.paid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "badge badge-red",
									children: "Belum Lunas"
								}) : null
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.kind === "in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: t.income }) : "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.kind === "out" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: t.expense }) : "-" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "icon-btn yellow",
								type: "button",
								"aria-label": "Edit",
								onClick: () => go(`/wallet-act&type=edit&id=${t.id}`),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
							})
						]
					}, t.id))
				]
			}, d.date))] }) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "fab",
			type: "button",
			"aria-label": "Tambah transaksi",
			onClick: () => go(`/wallet-act&type=add&id=${wallet.id}`),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			open: filterOpen,
			title: "Pilih Rentang Tanggal",
			onClose: () => setFilter(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal Mulai",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: dFrom,
						onChange: setDFrom
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal Akhir",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: dTo,
						onChange: setDTo
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Urutkan",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativeSelect, {
						value: dOrder,
						onChange: (v) => setDOrder(v),
						options: [{
							value: "desc",
							label: "Terbaru"
						}, {
							value: "asc",
							label: "Terlama"
						}]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green btn-block",
					type: "button",
					onClick: () => {
						setFrom(dFrom);
						setTo(dTo);
						setOrder(dOrder);
						setFilter(false);
					},
					children: "Cari Data"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			open: editOpen,
			title: "Ubah Data Wallet",
			onClose: () => setEdit(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nama Dompet",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { size: 16 }),
						value: name,
						onChange: setName
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Penanggung Jawab",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select2, {
						value: pic,
						onChange: setPic,
						placeholder: "--- Pilih Penanggung Jawab ---",
						options: aliveUsers(data)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green-d btn-block",
					type: "button",
					onClick: () => {
						saveWallet({
							id: wallet.id,
							name: name.trim(),
							picUserId: pic
						});
						toast("Dompet diperbarui");
						setEdit(false);
					},
					children: "Simpan"
				})
			]
		})
	] });
}
function aliveUsers(data) {
	return data.users.filter((u) => !u.deletedAt).map((u) => ({
		value: u.id,
		label: u.username
	}));
}
function group(rows, order) {
	const map = /* @__PURE__ */ new Map();
	for (const t of rows) {
		const g = map.get(t.date) ?? {
			date: t.date,
			income: 0,
			expense: 0,
			rows: []
		};
		g.income += t.kind === "in" ? t.income : 0;
		g.expense += t.kind === "out" ? t.expense : 0;
		g.rows.push(t);
		map.set(t.date, g);
	}
	return [...map.values()].sort((a, b) => order === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
}
function WalletActPage() {
	const { q } = useSpecial();
	const type = q.get("type") || "add";
	const id = q.get("id") || "";
	const data = useEproyek();
	const go = useGo();
	const toast = useUi((s) => s.toast);
	const save = useEproyek((s) => s.saveWalletTx);
	const tx = type === "edit" ? data.walletTxs.find((t) => t.id === id && !t.deletedAt) : void 0;
	const walletId = type === "add" ? Number(id) : tx?.walletId;
	const wallet = data.wallets.find((w) => w.id === walletId && !w.deletedAt);
	useTitle(`${type === "edit" ? "Ubah" : "Tambah"} Data Dompet | eProyek`);
	const [tab, setTab] = (0, import_react.useState)(tx?.kind || "in");
	const [income, setIncome] = (0, import_react.useState)(tx ? String(tx.income || "") : "");
	const [capital, setCapital] = (0, import_react.useState)(tx ? String(tx.capital || "") : "");
	const [expense, setExpense] = (0, import_react.useState)(tx ? String(tx.expense || "") : "");
	const [paid, setPaid] = (0, import_react.useState)(tx ? tx.paid : true);
	const [note, setNote] = (0, import_react.useState)(tx?.note || "");
	const [date, setDate] = (0, import_react.useState)(tx?.date || todayISO());
	const [more, setMore] = (0, import_react.useState)(true);
	if (!wallet) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "panel",
		children: "Dompet tidak ditemukan."
	});
	const current = wallet;
	const shownIncome = parseMoney(income);
	function persist() {
		if (!date) {
			toast("Tanggal transaksi wajib diisi");
			return;
		}
		if (tab === "in" && shownIncome <= 0) {
			toast("Total pemasukan wajib diisi");
			return;
		}
		if (tab === "out" && parseMoney(expense) <= 0) {
			toast("Total pengeluaran wajib diisi");
			return;
		}
		save({
			id: tx?.id,
			walletId: current.id,
			kind: tab,
			income: tab === "in" ? shownIncome : 0,
			capital: tab === "in" ? parseMoney(capital) : 0,
			expense: tab === "out" ? parseMoney(expense) : 0,
			paid,
			note,
			date
		});
		toast("Transaksi disimpan");
		go(`/wallet&id=${current.id}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "page-title",
				children: [
					type === "edit" ? "Ubah" : "Tambah",
					" Data Dompet (",
					wallet.name,
					")"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "page-sub",
				children: [
					"Berikut form untuk ",
					type === "edit" ? "Ubah" : "Tambah",
					" data dompet (",
					wallet.name,
					") yang ada di eProyek."
				]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "seg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: tab === "in" ? "on" : "",
				onClick: () => setTab("in"),
				children: ["Pemasukan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-btn green",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 14 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: tab === "out" ? "on" : "",
				onClick: () => setTab("out"),
				children: ["Pengeluaran ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "icon-btn red",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { size: 14 })
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [tab === "in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "TOTAL PEMASUKAN",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: income,
						onChange: setIncome
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "HARGA MODAL",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: capital,
						onChange: setCapital
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "day-h",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TOTAL PEMASUKAN" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: shownIncome })]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "TOTAL PENGELUARAN",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: expense,
					onChange: setExpense
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "day-h",
				style: { marginTop: 12 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "STATUS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pill-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `pill ok${paid ? "" : " off"}`,
						onClick: () => setPaid(true),
						children: "Lunas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `pill no${paid ? " off" : ""}`,
						onClick: () => setPaid(false),
						children: "Belum Lunas"
					})]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 12 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "collapse-h",
					type: "button",
					onClick: () => setMore((v) => !v),
					children: ["Informasi Lainnya ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: more ? "▴" : "▾" })]
				}),
				more ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Catatan",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
						value: note,
						onChange: setNote,
						placeholder: "Tuliskan Catatan"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tanggal Transaksi",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						type: "date",
						value: date,
						onChange: setDate
					})
				})] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-green-d btn-block",
					type: "button",
					onClick: persist,
					children: "Simpan"
				})
			]
		})
	] });
}
//#endregion
export { WalletDetailPage as n, WalletStatisticPage as r, WalletActPage as t };
