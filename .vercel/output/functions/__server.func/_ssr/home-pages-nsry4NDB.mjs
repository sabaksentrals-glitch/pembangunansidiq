import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Mic, X as CircleCheck, Y as ClipboardCheck, c as Trash2, f as Send, g as Play, r as Users } from "../_libs/lucide-react.mjs";
import { A as doneProjects, E as rp, H as projectSaldo, J as userName, K as spendOf, O as alive, W as runningProjects, X as walletAlive, Y as verifyCount, Z as walletTx, b as fmtClock, c as SearchBox, g as useEproyek, h as useUi, i as Logo, m as useTitle, n as DataTable, o as Money, p as useGo, q as sumTx, x as fmtDate } from "./router-CkP9cQDb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/home-pages-nsry4NDB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function findProject(d, q) {
	return alive(d.projects).find((p) => q.includes(p.name.toLowerCase()));
}
function findWallet(d, q) {
	return walletAlive(d).find((w) => q.includes(w.name.toLowerCase()));
}
function answerQuestion(d, raw) {
	const q = raw.toLowerCase().trim();
	const running = runningProjects(d);
	const done = doneProjects(d);
	const project = findProject(d, q);
	const wallet = findWallet(d, q);
	if (project && (q.includes("saldo") || q.includes("budget") || q.includes("pengeluaran") || q.includes("biaya"))) {
		const spend = spendOf(d, project.id);
		const saldo = project.budget - spend.total;
		return [
			`${project.name} (${project.status === "running" ? "berjalan" : "selesai"}).`,
			`Budget ${rp(project.budget)}.`,
			`Pengeluaran ${rp(spend.total)}: barang ${rp(spend.barang)}, gaji ${rp(spend.pengeluaran)}, absensi ${rp(spend.absensi)}, biaya lain ${rp(spend.biaya)}, overtime ${rp(spend.overtime)}.`,
			`Saldo ${rp(saldo)}.`,
			`Penanggung jawab ${userName(d, project.picUserId)}.`
		].join(" ");
	}
	if (wallet && (q.includes("untung") || q.includes("laba") || q.includes("saldo") || q.includes("masuk") || q.includes("keluar") || q.includes("dompet") || q.includes("wallet"))) {
		const sum = sumTx(walletTx(d, wallet.id));
		return `${wallet.name}: pemasukan ${rp(sum.pemasukan)}, pengeluaran ${rp(sum.pengeluaran)}, keuntungan ${rp(sum.keuntungan)}. Penanggung jawab ${userName(d, wallet.picUserId)}.`;
	}
	if (project) {
		const saldo = projectSaldo(d, project.id);
		return `${project.name} budget ${rp(project.budget)}, saldo ${rp(saldo)}, status ${project.status === "running" ? "berlangsung" : "selesai"}, PIC ${userName(d, project.picUserId)}.`;
	}
	if (q.includes("project selesai") || q.includes("proyek selesai")) {
		if (!done.length) return "Belum ada project selesai.";
		return `Project selesai (${done.length}): ${done.map((p) => p.name).join(", ")}.`;
	}
	if (q.includes("project") || q.includes("proyek")) {
		const totalBudget = running.reduce((s, p) => s + p.budget, 0);
		return `Project berjalan ${running.length} dengan total budget ${rp(totalBudget)}: ${running.map((p) => `${p.name} (${rp(p.budget)})`).join("; ")}. Project selesai ${done.length}.`;
	}
	if (q.includes("dompet") || q.includes("wallet") || q.includes("keuntungan")) {
		const rows = walletAlive(d).map((w) => ({
			w,
			...sumTx(walletTx(d, w.id))
		}));
		const all = rows.reduce((a, r) => ({
			pemasukan: a.pemasukan + r.pemasukan,
			pengeluaran: a.pengeluaran + r.pengeluaran,
			keuntungan: a.keuntungan + r.keuntungan
		}), {
			pemasukan: 0,
			pengeluaran: 0,
			keuntungan: 0
		});
		const top = [...rows].sort((a, b) => b.keuntungan - a.keuntungan)[0];
		return `Total ${rows.length} dompet. Pemasukan ${rp(all.pemasukan)}, pengeluaran ${rp(all.pengeluaran)}, keuntungan ${rp(all.keuntungan)}. Keuntungan tertinggi: ${top ? `${top.w.name} ${rp(top.keuntungan)}` : "-"}.`;
	}
	if (q.includes("gaji") || q.includes("hutang")) {
		const rows = alive(d.payrolls);
		const gaji = rows.filter((r) => r.kind === "Gaji").reduce((s, r) => s + r.amount, 0);
		const hutang = rows.filter((r) => r.kind === "Hutang").reduce((s, r) => s + r.amount, 0);
		return `Total gaji tercatat ${rp(gaji)} dan hutang ${rp(hutang)} dari ${rows.length} transaksi di semua project. Selisih ${rp(gaji - hutang)}.`;
	}
	if (q.includes("barang") || q.includes("harga")) {
		const goods = alive(d.goods);
		const avg = goods.length ? goods.reduce((s, g) => s + g.buyPrice, 0) / goods.length : 0;
		return `Ada ${goods.length} barang di ${alive(d.shops).length} toko. Rata-rata harga beli ${rp(avg)}. Contoh: ${goods.slice(0, 3).map((g) => `${g.name} ${rp(g.buyPrice)}`).join(", ")}.`;
	}
	if (q.includes("toko")) {
		const shops = alive(d.shops);
		return `Data toko ${shops.length}: ${shops.slice(0, 8).map((s) => s.name).join(", ")}.`;
	}
	if (q.includes("karyawan") || q.includes("anggota") || q.includes("tukang")) return `Anggota aktif ${alive(d.members).length}. Penugasan karyawan di project ${alive(d.assignments).length}.`;
	if (q.includes("verifikasi")) {
		const v = verifyCount(d);
		return `Antrian verifikasi ${v.total}: karyawan ${v.karyawan}, barang ${v.barang}, gaji ${v.gaji}, nota ${v.nota}, absensi ${v.absensi}.`;
	}
	if (q.includes("hapus") || q.includes("dihapus")) return d.tombstones.length ? `Ada ${d.tombstones.length} data terhapus. Terbaru: ${d.tombstones.slice(0, 3).map((t) => `${t.entity} ${t.label}`).join("; ")}.` : "Belum ada data yang dihapus.";
	if (q.includes("inventaris")) return `Inventaris aktif ${alive(d.inventories).length} baris dari semua project.`;
	const v = verifyCount(d);
	const wallets = walletAlive(d);
	const sum = wallets.reduce((a, w) => {
		const s = sumTx(walletTx(d, w.id));
		return {
			pemasukan: a.pemasukan + s.pemasukan,
			pengeluaran: a.pengeluaran + s.pengeluaran,
			keuntungan: a.keuntungan + s.keuntungan
		};
	}, {
		pemasukan: 0,
		pengeluaran: 0,
		keuntungan: 0
	});
	return `Ringkasan eProyek: ${running.length} project berjalan, ${done.length} selesai, verifikasi ${v.total}. Dompet ${wallets.length} dengan keuntungan ${rp(sum.keuntungan)} (masuk ${rp(sum.pemasukan)}, keluar ${rp(sum.pengeluaran)}). Tanya nama project atau dompet untuk saldo rincinya.`;
}
function LoginPage() {
	useTitle("Sign In | eProyek");
	const login = useEproyek((s) => s.login);
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [err, setErr] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "login-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "login-card",
			onSubmit: (e) => {
				e.preventDefault();
				if (!login(username, password)) setErr("Username atau password salah.");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "login-deco",
					"aria-hidden": true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "blob a" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "blob b" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "blob c" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "login-logo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "login-copy",
					children: "Let's get you signed in. Masukkan username dan password Anda untuk melanjutkan."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Username ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "req",
						children: "*"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control",
						value: username,
						placeholder: "Enter Username",
						onChange: (e) => setUsername(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { height: 12 } }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Password ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "req",
						children: "*"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control",
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value)
					})]
				}),
				err ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "err",
					style: { marginTop: 8 },
					children: err
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-indigo btn-block",
					style: { marginTop: 16 },
					type: "submit",
					children: "Login"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "demo-hint",
					children: "Demo: Alfikri27 atau admin / admin123 · staff / staff123"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
			className: "footer",
			children: "© 2026 WSCreator. All right reserved"
		})]
	});
}
function DashboardPage() {
	useTitle("Dashboard | eProyek");
	const go = useGo();
	const data = useEproyek();
	const v = verifyCount(data);
	const running = runningProjects(data);
	const done = doneProjects(data);
	const [q1, setQ1] = (0, import_react.useState)("");
	const [q2, setQ2] = (0, import_react.useState)("");
	const cols = (withEnd = true) => [
		{
			key: "no",
			header: "NO",
			render: (_r, i) => i + 1
		},
		{
			key: "name",
			header: "NAMA PROYEK",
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
			key: "end",
			header: "TANGGAL SELESAI",
			sort: (r) => withEnd ? r.doneDate || r.estDate : r.estDate,
			render: (r) => fmtDate(withEnd && r.status === "done" ? r.doneDate : r.estDate)
		},
		{
			key: "act",
			header: "#",
			align: "center",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "icon-btn blue",
				type: "button",
				"aria-label": "Detail",
				onClick: () => go(`/project-details&id=${r.id}`),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 14 })
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "page-head",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: "Dashboard"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "stat-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "stat-card",
					type: "button",
					onClick: () => go("/verification"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "stat-ico purple",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "stat-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-num",
							children: v.total
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-label",
							children: "Verifikasi Hapus"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "stat-card",
					type: "button",
					onClick: () => go("/project-running"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "stat-ico green",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "stat-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-num",
							children: running.length
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-label",
							children: "Project Berjalan"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "stat-card",
					type: "button",
					onClick: () => go("/project-success"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "stat-ico blue",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "stat-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-num",
							children: done.length
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-label",
							children: "Project Selesai"
						})]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dash-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Project Berjalan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "table-tools",
						style: { padding: "0 0 8px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
							value: q1,
							onChange: setQ1,
							placeholder: "Search:"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: running.filter((p) => p.name.toLowerCase().includes(q1.toLowerCase())),
						columns: cols(false),
						pageSizes: [
							10,
							25,
							50,
							100
						],
						defaultPageSize: 10,
						footer: "en",
						empty: "No data available in table",
						resetKey: q1
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-h",
						children: "Proyek Selesai"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "table-tools",
						style: { padding: "0 0 8px" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
							value: q2,
							onChange: setQ2,
							placeholder: "Search:"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: done.filter((p) => p.name.toLowerCase().includes(q2.toLowerCase())),
						columns: cols(true),
						pageSizes: [
							10,
							25,
							50,
							100
						],
						defaultPageSize: 10,
						footer: "en",
						empty: "No data available in table",
						resetKey: q2
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: { display: "none" },
			children: spendOf(data, running[0]?.id || "").total
		})
	] });
}
function ChatPage() {
	useTitle("Chat AI | eProyek");
	const data = useEproyek();
	const push = useEproyek((s) => s.pushChat);
	const clear = useEproyek((s) => s.clearChat);
	const toast = useUi((s) => s.toast);
	const [text, setText] = (0, import_react.useState)("");
	const [typing, setTyping] = (0, import_react.useState)(false);
	const end = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		end.current?.scrollIntoView({ block: "end" });
	}, [data.chats, typing]);
	function send(message) {
		const q = message.trim();
		if (!q) return;
		setText("");
		setTyping(true);
		const reply = answerQuestion(useEproyek.getState(), q);
		window.setTimeout(() => {
			push(q, reply);
			setTyping(false);
		}, 280);
	}
	function play(t) {
		const synth = window.speechSynthesis;
		if (!synth) {
			toast("Suara tidak tersedia di browser ini");
			return;
		}
		synth.cancel();
		const u = new SpeechSynthesisUtterance(t);
		u.lang = "id-ID";
		synth.speak(u);
	}
	function mic() {
		const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!Ctor) {
			toast("Mikrofon tidak tersedia di browser ini");
			return;
		}
		const rec = new Ctor();
		rec.lang = "id-ID";
		rec.onresult = (ev) => {
			const said = ev.results[0]?.[0]?.transcript || "";
			setText(said);
		};
		try {
			rec.start();
		} catch {
			toast("Mikrofon sedang dipakai");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel chat-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-h",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "AI Assistant" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "status-live",
					children: "Local AI Connected"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "icon-btn red",
					type: "button",
					"aria-label": "Hapus riwayat",
					onClick: () => clear(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chat-log",
				children: [
					data.chats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "empty",
						children: "Tanyakan data proyek, dompet, gaji, atau pembelian."
					}) : null,
					data.chats.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `bubble ${m.role}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: { whiteSpace: "pre-wrap" },
							children: m.text
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bubble-tools",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => play(m.text),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 12 }), " Play"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtClock(new Date(m.time)) })]
						})]
					}, m.id)),
					typing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bubble ai",
						children: "Menyusun jawaban..."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: end })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "chat-input",
				onSubmit: (e) => {
					e.preventDefault();
					send(text);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control",
						placeholder: "Enter message...",
						value: text,
						onChange: (e) => setText(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-plain",
						type: "button",
						"aria-label": "Mikrofon",
						onClick: mic,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 18 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn btn-indigo",
						type: "submit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), " Send"]
					})
				]
			})
		]
	});
}
//#endregion
export { DashboardPage as n, LoginPage as r, ChatPage as t };
