import { useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Banknote, Calendar, Coins, FileDown, HardDrive, Lock, Pencil, Pin, Plus, Receipt, Trash2, User } from "lucide-react";
import { alive, sumTx, walletTx } from "@/lib/eproyek/calc";
import { fmtDate, inRange, parseMoney, rp, todayISO } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import type { WalletTx } from "@/lib/eproyek/types";
import { useExports } from "./export-actions";
import { confirmDelete, Field, Modal, Money, NativeSelect, Select2, TextInput, useGo, useTitle } from "./ui";

function useSpecial() {
  const path = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) });
  const q = path.includes("&") ? new URLSearchParams(path.slice(path.indexOf("&") + 1)) : new URLSearchParams();
  const head = path.split("&")[0];
  return { path, head, q };
}

export function WalletStatisticPage() {
  useTitle("Statistik Dompet | eProyek");
  const data = useEproyek();
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [draftFrom, setDraftFrom] = useState(todayISO());
  const [draftTo, setDraftTo] = useState(todayISO());
  const wallets = alive(data.wallets).sort((a, b) => a.order - b.order || a.id - b.id);
  const cards = wallets.map((w) => {
    const rows = walletTx(data, w.id).filter((t) => inRange(t.date, from, to));
    const sum = sumTx(rows);
    const note = rows.find((t) => t.note)?.note || "-";
    return { w, ...sum, note };
  });
  const all = cards.reduce(
    (a, c) => ({ pemasukan: a.pemasukan + c.pemasukan, pengeluaran: a.pengeluaran + c.pengeluaran, keuntungan: a.keuntungan + c.keuntungan }),
    { pemasukan: 0, pengeluaran: 0, keuntungan: 0 },
  );
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Statistik Dompet</h1>
          <p className="page-sub">Berikut adalah data statistik dompet yang ada di eProyek.</p>
        </div>
        <button className="btn btn-outline-green" type="button" onClick={() => setOpen(true)}>Filter</button>
      </div>
      <section className="panel wallet-sum sum-card">
        <div className="sum-pair">
          <div><div className="k">PEMASUKAN</div><div className="v" style={{ justifyContent: "center" }}><Money value={all.pemasukan} /></div></div>
          <div><div className="k">PENGELUARAN</div><div className="v" style={{ justifyContent: "center" }}><Money value={all.pengeluaran} /></div></div>
        </div>
        <div className="profit-bar"><span>KEUNTUNGAN</span><span><Money value={all.keuntungan} /></span></div>
      </section>
      <div className="wallet-stats">
        {cards.map((c) => (
          <article key={c.w.id} className="panel">
            <div className="panel-h">{c.w.name}</div>
            <div className="kv"><span>Penjualan</span><Money value={c.pemasukan} /></div>
            <div className="kv"><span>Pengeluaran</span><Money value={c.pengeluaran} /></div>
            <div className="kv"><span>Keuntungan</span><Money value={c.keuntungan} /></div>
            <div className="kv"><span>Catatan</span><span>{c.note}</span></div>
          </article>
        ))}
      </div>
      <Modal open={open} title="Filter" onClose={() => setOpen(false)}>
        <Field label="Tanggal Mulai"><TextInput type="date" value={draftFrom} onChange={setDraftFrom} /></Field>
        <Field label="Tanggal Akhir"><TextInput type="date" value={draftTo} onChange={setDraftTo} /></Field>
        <button className="btn btn-green btn-block" type="button" onClick={() => { setFrom(draftFrom); setTo(draftTo); setOpen(false); }}>Cari Data</button>
        <button className="btn btn-ghost btn-block" type="button" onClick={() => { setFrom(""); setTo(""); setOpen(false); }}>Reset</button>
      </Modal>
    </div>
  );
}

export function WalletDetailPage() {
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
  const [filterOpen, setFilter] = useState(false);
  const [editOpen, setEdit] = useState(false);
  const [reportOpen, setReport] = useState(true);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [order, setOrder] = useState<"desc" | "asc">("desc");
  const [dFrom, setDFrom] = useState(todayISO());
  const [dTo, setDTo] = useState(todayISO());
  const [dOrder, setDOrder] = useState<"desc" | "asc">("desc");
  const [name, setName] = useState(wallet?.name || "");
  const [pic, setPic] = useState(wallet?.picUserId || "");
  if (!wallet) return <div className="panel">Dompet tidak ditemukan.</div>;
  const rows = walletTx(data, wallet.id).filter((t) => inRange(t.date, from, to));
  const sum = sumTx(rows);
  const days = group(rows, order);
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">{wallet.name}</h1>
          <p className="page-sub">Berikut adalah data dompet yang ada di eProyek.</p>
        </div>
        <div className="tool-row">
          <button className="icon-btn blue" type="button" aria-label="Filter" onClick={() => setFilter(true)}><Calendar size={14} /></button>
          <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => { setName(wallet.name); setPic(wallet.picUserId); setEdit(true); }}><Pencil size={14} /></button>
          <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete("Hapus dompet ini?").then((ok) => { if (!ok) return; delWallet(wallet.id); toast("Dompet dihapus"); go("/dashboard"); })}><Trash2 size={14} /></button>
          <button className="icon-btn indigo" type="button" aria-label="PDF" onClick={() => exp.pdf(`dompet-${wallet.id}.pdf`, wallet.name, [`Pemasukan ${rp(sum.pemasukan)}`, `Pengeluaran ${rp(sum.pengeluaran)}`, `Keuntungan ${rp(sum.keuntungan)}`, ...rows.map((t) => `${t.date} ${t.note} ${t.kind}`)])}><FileDown size={14} /></button>
          <button className="icon-btn green" type="button" aria-label="Drive" onClick={() => exp.drive("Dompet", `${wallet.name}.xlsx`, [["Tanggal", "Jenis", "Nominal", "Catatan"], ...rows.map((t) => [t.date, t.kind, t.kind === "in" ? t.income : t.expense, t.note])])}><HardDrive size={14} /></button>
        </div>
      </div>
      <section className="panel sum-card">
        <div className="sum-pair">
          <div><div className="k">PEMASUKAN</div><div className="v"><Money value={sum.pemasukan} /></div></div>
          <div><div className="k">PENGELUARAN</div><div className="v"><Money value={sum.pengeluaran} /></div></div>
        </div>
      </section>
      <div className="profit-bar"><span>KEUNTUNGAN</span><span><Money value={sum.keuntungan} /></span></div>
      <section className="panel">
        <button className="collapse-h" type="button" onClick={() => setReport((v) => !v)}>Laporan Keuangan <span>{reportOpen ? "▴" : "▾"}</span></button>
        {reportOpen ? (
          <div>
            {days.length === 0 ? <div className="empty">No data available in table</div> : null}
            {days.map((d) => (
              <div className="day-block" key={d.date}>
                <div className="day-h"><span>{fmtDate(d.date)}</span><Money value={d.income - d.expense} /></div>
                <div className="day-cols"><span>Catatan</span><span>Penjualan</span><span>Pengeluaran</span><span /></div>
                {d.rows.map((t) => (
                  <div className="day-row" key={t.id}>
                    <span>{t.note || "-"} {!t.paid ? <span className="badge badge-red">Belum Lunas</span> : null}</span>
                    <span>{t.kind === "in" ? <Money value={t.income} /> : "-"}</span>
                    <span>{t.kind === "out" ? <Money value={t.expense} /> : "-"}</span>
                    <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => go(`/wallet-act&type=edit&id=${t.id}`)}><Pencil size={14} /></button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </section>
      <button className="fab" type="button" aria-label="Tambah transaksi" onClick={() => go(`/wallet-act&type=add&id=${wallet.id}`)}>
        <Plus />
      </button>
      <Modal open={filterOpen} title="Pilih Rentang Tanggal" onClose={() => setFilter(false)}>
        <Field label="Tanggal Mulai"><TextInput type="date" value={dFrom} onChange={setDFrom} /></Field>
        <Field label="Tanggal Akhir"><TextInput type="date" value={dTo} onChange={setDTo} /></Field>
        <Field label="Urutkan">
          <NativeSelect value={dOrder} onChange={(v) => setDOrder(v as "desc" | "asc")} options={[{ value: "desc", label: "Terbaru" }, { value: "asc", label: "Terlama" }]} />
        </Field>
        <button className="btn btn-green btn-block" type="button" onClick={() => { setFrom(dFrom); setTo(dTo); setOrder(dOrder); setFilter(false); }}>Cari Data</button>
      </Modal>
      <Modal open={editOpen} title="Ubah Data Wallet" onClose={() => setEdit(false)}>
        <Field label="Nama Dompet"><TextInput icon={<User size={16} />} value={name} onChange={setName} /></Field>
        <Field label="Penanggung Jawab">
          <Select2 value={pic} onChange={setPic} placeholder="--- Pilih Penanggung Jawab ---" options={aliveUsers(data)} />
        </Field>
        <button className="btn btn-green-d btn-block" type="button" onClick={() => { saveWallet({ id: wallet.id, name: name.trim(), picUserId: pic }); toast("Dompet diperbarui"); setEdit(false); }}>Simpan</button>
      </Modal>
    </div>
  );
}

function aliveUsers(data: { users: { id: string; username: string; deletedAt: string | null }[] }) {
  return data.users.filter((u) => !u.deletedAt).map((u) => ({ value: u.id, label: u.username }));
}

function group(rows: WalletTx[], order: "desc" | "asc") {
  const map = new Map<string, { date: string; income: number; expense: number; rows: WalletTx[] }>();
  for (const t of rows) {
    const g = map.get(t.date) ?? { date: t.date, income: 0, expense: 0, rows: [] };
    g.income += t.kind === "in" ? t.income : 0;
    g.expense += t.kind === "out" ? t.expense : 0;
    g.rows.push(t);
    map.set(t.date, g);
  }
  return [...map.values()].sort((a, b) => (order === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
}

export function WalletActPage() {
  const { q } = useSpecial();
  const type = q.get("type") || "add";
  const id = q.get("id") || "";
  const data = useEproyek();
  const go = useGo();
  const toast = useUi((s) => s.toast);
  const save = useEproyek((s) => s.saveWalletTx);
  const tx = type === "edit" ? data.walletTxs.find((t) => t.id === id && !t.deletedAt) : undefined;
  const walletId = type === "add" ? Number(id) : tx?.walletId;
  const wallet = data.wallets.find((w) => w.id === walletId && !w.deletedAt);
  useTitle(`${type === "edit" ? "Ubah" : "Tambah"} Data Dompet | eProyek`);
  const [tab, setTab] = useState<"in" | "out">(tx?.kind || "in");
  const [income, setIncome] = useState(tx ? String(tx.income || 0) : "0");
  const [capital, setCapital] = useState(tx ? String(tx.capital || 0) : "0");
  const [expense, setExpense] = useState(tx ? String(tx.expense || 0) : "0");
  const [paid, setPaid] = useState(tx ? tx.paid : true);
  const [note, setNote] = useState(tx?.note || "");
  const [date, setDate] = useState(tx?.date || "");
  const [more, setMore] = useState(true);
  if (!wallet) return <div className="panel">Dompet tidak ditemukan.</div>;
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
      date,
    });
    toast("Transaksi disimpan");
    go(`/wallet&id=${current.id}`);
  }
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">{type === "edit" ? "Ubah" : "Tambah"} Data Dompet ({wallet.name})</h1>
          <p className="page-sub">Berikut form untuk {type === "edit" ? "Ubah" : "Tambah"} data dompet ({wallet.name}) yang ada di eProyek.</p>
        </div>
      </div>
      <div className="seg">
        <button type="button" className={tab === "in" ? "on" : ""} onClick={() => setTab("in")}>Pemasukan <span className="icon-btn green"><Lock size={14} /></span></button>
        <button type="button" className={tab === "out" ? "on" : ""} onClick={() => setTab("out")}>Pengeluaran <span className="icon-btn red"><Pin size={14} /></span></button>
      </div>
      <section className="panel" style={{ marginTop: 12 }}>
        {tab === "in" ? (
          <>
            <label className="line-field">
              <span className="line-lab"><Banknote size={15} /> TOTAL PEMASUKAN</span>
              <input className="line-input" value={income} onChange={(e) => setIncome(e.target.value)} />
            </label>
            <label className="line-field">
              <span className="line-lab"><Coins size={15} /> HARGA MODAL</span>
              <input className="line-input" value={capital} onChange={(e) => setCapital(e.target.value)} />
            </label>
            <div className="day-h" style={{ marginTop: 8 }}><span>TOTAL PEMASUKAN</span><Money value={shownIncome} /></div>
          </>
        ) : (
          <label className="line-field">
            <span className="line-lab"><Receipt size={15} /> TOTAL PENGELUARAN</span>
            <input className="line-input" value={expense} onChange={(e) => setExpense(e.target.value)} />
          </label>
        )}
        <div className="day-h" style={{ marginTop: 12 }}>
          <span>STATUS</span>
          <div className="pill-row">
            <button type="button" className={`pill ok${paid ? "" : " off"}`} onClick={() => setPaid(true)}>Lunas</button>
            <button type="button" className={`pill no${paid ? "" : " on"}`} onClick={() => setPaid(false)}>Belum Lunas</button>
          </div>
        </div>
      </section>
      <section className="panel" style={{ marginTop: 12 }}>
        <button className="collapse-h" type="button" onClick={() => setMore((v) => !v)}>Informasi Lainnya <span>{more ? "▴" : "▾"}</span></button>
        {more ? (
          <>
            <Field label="Catatan">
              <div className="icon-field top">
                <span className="lead"><Pencil size={14} /></span>
                <textarea className="area with-icon" value={note} placeholder="Tuliskan Catatan" onChange={(e) => setNote(e.target.value)} />
              </div>
            </Field>
            <Field label="Tanggal Transaksi">
              <TextInput icon={<Calendar size={14} />} type="date" value={date} onChange={setDate} />
            </Field>
          </>
        ) : null}
        <button className="btn btn-green-d btn-block" type="button" onClick={persist}>Simpan</button>
      </section>
    </div>
  );
}
