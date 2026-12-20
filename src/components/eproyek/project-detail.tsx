import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  Banknote,
  Briefcase,
  Building2,
  CalendarDays,
  Clock,
  Download,
  File,
  FileDown,
  Fingerprint,
  FolderOpen,
  GripVertical,
  HardDrive,
  Image as ImageIcon,
  KeyRound,
  MapPin,
  Pencil,
  Phone,
  PieChart,
  PiggyBank,
  RefreshCw,
  Shield,
  Store,
  Trash2,
  UserRound,
  Wallet,
} from "lucide-react";
import {
  assignmentLabel,
  gajiSummary,
  goodsById,
  memberById,
  projectAssignments,
  projectAttendance,
  projectCosts,
  projectOvertime,
  projectPayroll,
  projectPurchases,
  shopName,
  spendOf,
} from "@/lib/eproyek/calc";
import { fmtDate, inRange, parseMoney, readImageFile, rp, todayISO } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import type { Assignment, EmpCategory, EmpType, Purchase } from "@/lib/eproyek/types";
import { useExports } from "./export-actions";
import { InventoryForm } from "./master-pages";
import {
  confirmDelete,
  DataTable,
  Field,
  Modal,
  Money,
  NativeSelect,
  SearchBox,
  Select2,
  TextArea,
  TextInput,
  useGo,
  useTitle,
  type Col,
} from "./ui";

const CATS: EmpCategory[] = ["Tetap", "Kontrak", "Freelance", "Magang", "Harian"];
const TYPES: EmpType[] = ["Harian", "Bulanan"];

export function ProjectDetailPage() {
  const path = useRouterState({ select: (s) => decodeURIComponent(s.location.pathname) });
  const id = new URLSearchParams(path.includes("&") ? path.slice(path.indexOf("&") + 1) : "").get("id") || "";
  const data = useEproyek();
  const project = data.projects.find((p) => p.id === id && !p.deletedAt);
  useTitle(project ? `Project Details ${project.name} | eProyek` : "Project Details | eProyek");
  const go = useGo();
  const end = useEproyek((s) => s.endProject);
  const toast = useUi((s) => s.toast);
  const [tab, setTab] = useState("karyawan");
  const [openInfo, setOpenInfo] = useState(true);
  if (!project) return <div className="panel">Project tidak ditemukan.</div>;
  const spend = spendOf(data, project.id);
  const saldo = project.budget - spend.total;
  const tabs = [
    { id: "karyawan", tip: "Karyawan", icon: <UserRound size={18} /> },
    { id: "absensi", tip: "Data Absensi", icon: <Fingerprint size={18} /> },
    { id: "item", tip: "Pembelian", icon: <Store size={18} /> },
    { id: "gaji", tip: "Informasi Gaji", icon: <Banknote size={18} /> },
    { id: "biaya", tip: "Biaya Lain", icon: <Briefcase size={18} /> },
    { id: "nota", tip: "File Nota", icon: <File size={18} /> },
    { id: "inv", tip: "Inventaris", icon: <Building2 size={18} /> },
    { id: "out", tip: "Detail Pengeluaran", icon: <PieChart size={18} /> },
  ];
  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">Project Details</h1>
        <div className="crumb">
          <button type="button" onClick={() => go("/dashboard")}>Dashboard</button>
          {" > "}
          <button type="button" onClick={() => go("/project-running")}>Project</button>
          {" > "}
          Project Details
        </div>
      </div>
      <section className="panel detail-hero">
        <div className="hero-top">
          <span className="hero-title">#Project - {project.name}</span>
          {project.status === "running" ? (
            <button
              className="badge badge-green"
              type="button"
              onClick={() =>
                void confirmDelete("Akhiri project ini? Project akan pindah ke Project Selesai.").then((ok) => {
                  if (!ok) return;
                  end(project.id);
                  toast("Project diakhiri");
                  go("/project-success");
                })
              }
            >
              Akhiri Project
            </button>
          ) : (
            <span className="badge badge-green">Selesai</span>
          )}
        </div>
        <div className="hero-grid">
          <div className="metric"><span className="metric-ico"><Wallet size={16} /></span><div><div className="k">BUDGET</div><div className="v"><Money value={project.budget} /></div></div></div>
          <div className="metric"><span className="metric-ico"><PiggyBank size={16} /></span><div><div className="k">SALDO</div><div className="v"><Money value={saldo} /></div></div></div>
          <div className="metric"><span className="metric-ico"><Banknote size={16} /></span><div><div className="k">PENGELUARAN</div><div className="v"><Money value={spend.total} /></div></div></div>
          <div className="metric"><span className="metric-ico"><Shield size={16} /></span><div><div className="k">STATUS</div><div className="v"><span className={`badge ${project.status === "running" ? "badge-cyan" : "badge-green"}`}>{project.status === "running" ? "Berlangsung" : "Selesai"}</span></div></div></div>
          <div className="metric"><span className="metric-ico"><CalendarDays size={16} /></span><div><div className="k">PROJECT MULAI</div><div className="v">{fmtDate(project.startDate)}</div></div></div>
          <div className="metric"><span className="metric-ico"><CalendarDays size={16} /></span><div><div className="k">PERKIRAAN SELESAI</div><div className="v">{fmtDate(project.estDate)}</div></div></div>
        </div>
      </section>
      <section className="panel" style={{ marginTop: 12 }}>
        <button className="collapse-h" type="button" onClick={() => setOpenInfo((v) => !v)}>Informasi Menu <span>{openInfo ? "▴" : "▾"}</span></button>
        {openInfo ? (
          <>
            <div className="icon-tabs">
              {tabs.map((t) => (
                <button key={t.id} type="button" title={t.tip} className={`icon-tab${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
                  {t.icon}
                </button>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              {tab === "karyawan" ? <TabEmployees projectId={project.id} /> : null}
              {tab === "absensi" ? <TabAbsensi projectId={project.id} /> : null}
              {tab === "item" ? <TabItems projectId={project.id} /> : null}
              {tab === "gaji" ? <TabGaji projectId={project.id} /> : null}
              {tab === "biaya" ? <TabBiaya projectId={project.id} /> : null}
              {tab === "nota" ? <TabNota projectId={project.id} /> : null}
              {tab === "inv" ? <TabInv projectId={project.id} /> : null}
              {tab === "out" ? <TabOut projectId={project.id} budget={project.budget} /> : null}
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}

function TabEmployees({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const save = useEproyek((s) => s.saveAssignment);
  const remove = useEproyek((s) => s.deleteAssignment);
  const reorder = useEproyek((s) => s.reorderAssignments);
  const sync = useEproyek((s) => s.syncAssignment);
  const toast = useUi((s) => s.toast);
  const [q, setQ] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [add, setAdd] = useState(false);
  const [edit, setEdit] = useState<Assignment | null>(null);
  const [sort, setSort] = useState(false);
  const rows = projectAssignments(data, projectId).filter((a) => {
    const m = memberById(data, a.memberId);
    return (m?.name || "").toLowerCase().includes(q.toLowerCase());
  });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safe = Math.min(page, pages);
  const slice = rows.slice((safe - 1) * pageSize, safe * pageSize);
  return (
    <div>
      <div className="tool-row" style={{ marginBottom: 10 }}>
        <button className="btn btn-tint green" type="button" onClick={() => setAdd(true)}>Tambah</button>
        <button className="btn btn-tint indigo" type="button" onClick={() => setSort(true)}>Urutkan</button>
      </div>
      <div className="table-tools" style={{ padding: 0 }}>
        <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Tuliskan Nama Karyawan" />
      </div>
      <div className="table-tools" style={{ padding: "10px 0 0" }}>
        <strong style={{ fontSize: 12, letterSpacing: "0.04em" }}>LIST DATA KARYAWAN:</strong>
        <select className="mini" aria-label="entries per page" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
          {[10, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="emp-list" style={{ marginTop: 10 }}>
        {slice.map((a) => {
          const m = memberById(data, a.memberId);
          return (
            <article key={a.id} className="emp-row">
              <div>
                <div className="emp-name">{m?.name || "-"}</div>
                <div className="acts">
                  <button className="icon-btn blue" type="button" aria-label="Edit" onClick={() => setEdit(a)}><Pencil size={14} /></button>
                  <button className="icon-btn yellow" type="button" aria-label="Sync" onClick={() => { sync(a.id); toast("Data karyawan diselaraskan"); }}><RefreshCw size={14} /></button>
                  <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(a.id))}><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="emp-fields">
                <span><UserRound size={13} /> {a.empType}</span>
                <span><Shield size={13} /> {a.category}</span>
                <span><Banknote size={13} /> <Money value={a.nominal} /></span>
                <span><Clock size={13} /> Toleransi: {a.tolerance}</span>
                <span><Clock size={13} /> Toleransi Tambahan: {a.extraTolerance}</span>
                <span><Phone size={13} /> {m?.whatsapp || "-"}</span>
                <span><MapPin size={13} /> {m?.address || "-"}</span>
                <span><span className="dot" /> {a.empType}</span>
              </div>
            </article>
          );
        })}
      </div>
      {rows.length === 0 ? <div className="empty">Nothing found.</div> : null}
      {rows.length > 0 ? (
        <div className="table-foot">
          <span>Data {(safe - 1) * pageSize + 1} s/d {Math.min(rows.length, safe * pageSize)} dari {rows.length} Data</span>
          <div className="pager">
            <button type="button" disabled={safe <= 1} onClick={() => setPage(safe - 1)} aria-label="Sebelumnya">‹</button>
            <button type="button" className="on">{safe}</button>
            <button type="button" disabled={safe >= pages} onClick={() => setPage(safe + 1)} aria-label="Berikutnya">›</button>
          </div>
        </div>
      ) : null}
      <EmployeeModal open={add} title="Tambah Karyawan ke Project" projectId={projectId} onClose={() => setAdd(false)} onSave={(v) => { save(v); toast("Karyawan ditambahkan"); setAdd(false); }} />
      <EmployeeModal open={!!edit} title="Ubah Data Karyawan di Project" projectId={projectId} assignment={edit} onClose={() => setEdit(null)} onSave={(v) => { save(v); toast("Karyawan diperbarui"); setEdit(null); }} />
      <SortEmployees open={sort} projectId={projectId} onClose={() => setSort(false)} onSave={(ids) => { reorder(projectId, ids); toast("Urutan disimpan"); setSort(false); }} />
    </div>
  );
}

function EmployeeModal({
  open, title, projectId, assignment, onClose, onSave,
}: {
  open: boolean; title: string; projectId: string; assignment?: Assignment | null; onClose: () => void;
  onSave: (v: { id?: string; projectId: string; memberId?: string; category: EmpCategory; baseSalary: number; workDays: number; hoursPerDay: number; empType: EmpType; nominal: number; note: string }) => void;
}) {
  const members = useEproyek((s) => s.members).filter((m) => !m.deletedAt);
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <EmpFields
        key={assignment?.id || "new"}
        showMember={!assignment}
        member0={assignment?.memberId || ""}
        cat0={assignment?.category || "Harian"}
        base0={assignment ? String(assignment.baseSalary) : ""}
        days0={assignment ? String(assignment.workDays) : ""}
        hours0={assignment ? String(assignment.hoursPerDay) : ""}
        type0={assignment?.empType === "Borongan" ? "Harian" : assignment?.empType || "Harian"}
        nom0={assignment ? String(assignment.nominal) : ""}
        note0={assignment?.note || ""}
        members={members.map((m) => ({ value: m.id, label: m.name }))}
        onSave={(v) => onSave({ id: assignment?.id, projectId, ...v })}
      />
    </Modal>
  );
}

function EmpFields(props: {
  showMember: boolean; member0: string; cat0: EmpCategory; base0: string; days0: string; hours0: string; type0: EmpType; nom0: string; note0: string;
  members: { value: string; label: string }[];
  onSave: (v: { memberId?: string; category: EmpCategory; baseSalary: number; workDays: number; hoursPerDay: number; empType: EmpType; nominal: number; note: string }) => void;
}) {
  const [memberId, setMember] = useState(props.member0);
  const [category, setCat] = useState(props.cat0);
  const [base, setBase] = useState(props.base0);
  const [days, setDays] = useState(props.days0);
  const [hours, setHours] = useState(props.hours0);
  const [empType, setType] = useState<EmpType>(props.type0);
  const [nominal, setNom] = useState(props.nom0);
  const [note, setNote] = useState(props.note0);
  const [err, setErr] = useState("");
  return (
    <>
      {props.showMember ? <Field label="Pilih Karyawan"><Select2 value={memberId} onChange={setMember} options={props.members} placeholder="--- Pilih Karyawan ---" /></Field> : null}
      <Field label="Kategori Karyawan"><NativeSelect value={category} onChange={(v) => setCat(v as EmpCategory)} options={[{ value: "", label: "Pilih" }, ...CATS.map((c) => ({ value: c, label: c }))]} /></Field>
      <Field label="Gaji Pokok (Bulanan)"><TextInput value={base} onChange={setBase} /></Field>
      <Field label="Hari Kerja/Bulan"><TextInput value={days} onChange={setDays} placeholder="Contoh: 25" /></Field>
      <Field label="Jam Kerja/Hari"><TextInput value={hours} onChange={setHours} placeholder="Contoh: 8" /></Field>
      <Field label="Tipe Karyawan"><NativeSelect value={empType} onChange={(v) => setType(v as EmpType)} options={TYPES.map((t) => ({ value: t, label: t }))} /></Field>
      <Field label="Nominal"><TextInput value={nominal} onChange={setNom} /><span className="hint">Per Jam</span></Field>
      <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
      {err ? <div className="err">{err}</div> : null}
      <button className="btn btn-green-d btn-block" type="button" onClick={() => {
        if (props.showMember && !memberId) { setErr("Pilih karyawan."); return; }
        if (!category) { setErr("Pilih kategori."); return; }
        props.onSave({ memberId, category, baseSalary: parseMoney(base), workDays: Number(days) || 0, hoursPerDay: Number(hours) || 0, empType, nominal: parseMoney(nominal), note });
      }}>Simpan</button>
    </>
  );
}

function SortEmployees({ open, projectId, onClose, onSave }: { open: boolean; projectId: string; onClose: () => void; onSave: (ids: string[]) => void }) {
  const data = useEproyek();
  const base = projectAssignments(data, projectId);
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    if (open) setIds(projectAssignments(useEproyek.getState(), projectId).map((a) => a.id));
  }, [open, projectId]);
  function move(from: number, to: number) {
    if (to < 0 || to >= ids.length) return;
    const next = [...ids];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    setIds(next);
  }
  return (
    <Modal open={open} title="Mengurutkan Data Karyawan" onClose={onClose}>
      {ids.map((id, i) => {
        const a = base.find((x) => x.id === id);
        const m = a ? memberById(data, a.memberId) : undefined;
        return (
          <div key={id} className="drag-item" draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", String(i))} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); move(Number(e.dataTransfer.getData("text/plain")), i); }}>
            <GripVertical size={16} />
            <span style={{ flex: 1 }}>{m?.name} <span className="hint">id: {id}</span></span>
            <button className="icon-plain" type="button" onClick={() => move(i, i - 1)}>↑</button>
            <button className="icon-plain" type="button" onClick={() => move(i, i + 1)}>↓</button>
          </div>
        );
      })}
      <button className="btn btn-indigo btn-block" type="button" onClick={() => onSave(ids)}>Simpan Urutan</button>
    </Modal>
  );
}

function TabAbsensi({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const file = data.driveFiles.find((f) => f.projectId === projectId && f.kind === "absensi");
  const rows = projectAttendance(data, projectId).filter((r) => inRange(r.date, from, to));
  const total = rows.reduce((s, r) => s + r.totalGaji, 0);
  const cols: Col<(typeof rows)[number]>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA TUKANG", render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-" },
    { key: "tol", header: "TOLERANSI", render: (r) => data.assignments.find((a) => a.id === r.assignmentId)?.tolerance ?? "-" },
    { key: "tol2", header: "TOLERANSI TAMBAHAN", render: (r) => data.assignments.find((a) => a.id === r.assignmentId)?.extraTolerance ?? "-" },
    { key: "st", header: "STATUS", render: (r) => r.status },
    { key: "nom", header: "NOMINAL", align: "right", render: (r) => <Money value={r.nominal} /> },
    { key: "gaji", header: "TOTAL GAJI", align: "right", render: (r) => <Money value={r.totalGaji} /> },
    { key: "hut", header: "TOTAL HUTANG", align: "right", render: (r) => <Money value={r.totalHutang} /> },
    { key: "sel", header: "SELISIH", align: "right", render: (r) => <Money value={r.totalGaji - r.totalHutang} /> },
    { key: "hadir", header: "KEHADIRAN", render: (r) => r.presence },
    { key: "aksi", header: "AKSI", render: () => "—" },
  ];
  return (
    <div>
      <div className="sum-box"><div className="k">Total Gaji</div><Money value={total} /></div>
      <div className="panel" style={{ margin: "10px 0" }}>
        <strong>Google Drive Absensi</strong>
        <div className="hint">{file ? `${file.name} · ${file.status} · ${fmtDate(file.syncedAt)} · ${file.size}` : "Belum ada file"}</div>
      </div>
      <div className="filters">
        <Field label="Dari"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="Sampai"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <button className="btn btn-ghost" type="button" onClick={() => { setFrom(""); setTo(""); }}>Reset</button>
      </div>
      <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100, 200]} defaultPageSize={25} footer="id" empty="No data available in table" resetKey={from + to} sizePlace="top" />
    </div>
  );
}

function TabItems({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const save = useEproyek((s) => s.savePurchase);
  const remove = useEproyek((s) => s.deletePurchase);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [shopId, setShop] = useState("");
  const [diff, setDiff] = useState("all");
  const [add, setAdd] = useState(false);
  const [edit, setEdit] = useState<Purchase | null>(null);
  const [view, setView] = useState<Purchase | null>(null);
  const file = data.driveFiles.find((f) => f.projectId === projectId && f.kind === "item");
  const removeFile = useEproyek((s) => s.removeDriveFile);
  let rows = projectPurchases(data, projectId).filter((r) => inRange(r.date, from, to));
  if (shopId) rows = rows.filter((r) => r.shopId === shopId);
  if (diff === "ada") rows = rows.filter((r) => r.price !== r.basePrice);
  if (diff === "nol") rows = rows.filter((r) => r.price === r.basePrice);
  const total = rows.reduce((s, r) => s + r.price * r.qty, 0);
  const sel = rows.reduce((s, r) => s + (r.price - r.basePrice) * r.qty, 0);
  const cols: Col<Purchase>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
    { key: "shop", header: "NAMA TOKO", render: (r) => shopName(data, r.shopId) },
    { key: "item", header: "NAMA BARANG", render: (r) => goodsById(data, r.goodsId)?.name || "-" },
    { key: "base", header: "HARGA DASAR", align: "right", render: (r) => <Money value={r.basePrice} /> },
    { key: "price", header: "HARGA", align: "right", render: (r) => <Money value={r.price} /> },
    { key: "sel", header: "SELISIH", align: "right", render: (r) => <Money value={(r.price - r.basePrice) * r.qty} /> },
    { key: "qty", header: "QTY", render: (r) => r.qty },
    { key: "tot", header: "TOTAL", align: "right", render: (r) => <Money value={r.price * r.qty} /> },
    { key: "note", header: "CATATAN", render: (r) => r.note },
    { key: "op", header: "OPERATOR", render: (r) => r.operator },
    { key: "act", header: "ACTION", align: "right", render: (r) => (
      <div className="acts">
        <button className="icon-btn blue" type="button" aria-label="Gambar" onClick={() => setView(r)}><ImageIcon size={14} /></button>
        <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => setEdit(r)}><Pencil size={14} /></button>
        <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(r.id))}><Trash2 size={14} /></button>
      </div>
    ) },
  ];
  return (
    <div>
      <div className="panel" style={{ marginBottom: 10 }}>
        <strong>Google Drive Item</strong>
        <div className="hint">{file ? `${file.name} · ${file.status} · ${fmtDate(file.syncedAt)} · ${file.size}` : "Belum ada file"}</div>
        {file ? (
          <div className="tool-row" style={{ marginTop: 8 }}>
            <button className="icon-btn blue" type="button" aria-label="Unduh" onClick={() => exp.pdf(file.name.replace(".xlsx", ".pdf"), file.name, rows.map((r) => goodsById(data, r.goodsId)?.name || ""))}><Download size={14} /></button>
            <button className="icon-btn green" type="button" aria-label="Buka" onClick={() => toast(file.status === "uploaded" ? "File dibuka di Drive (demo)" : "Status file: failed")}><FolderOpen size={14} /></button>
            <button className="icon-btn red" type="button" aria-label="Hapus file" onClick={() => removeFile(file.id)}><Trash2 size={14} /></button>
          </div>
        ) : null}
      </div>
      <div className="filters">
        <Field label="Dari"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="Sampai"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <button className="btn btn-ghost" type="button" onClick={() => { setFrom(""); setTo(""); }}>Reset</button>
        <button className="icon-btn blue" type="button" aria-label="PDF" onClick={() => exp.pdf("pembelian.pdf", "Pembelian", [`Total ${rp(total)}`])}><FileDown size={14} /></button>
        <button className="icon-btn green" type="button" aria-label="Drive" onClick={() => exp.drive("Pembelian", `project-item-${projectId}.xlsx`, [["Tanggal", "Barang", "Total"], ...rows.map((r) => [r.date, goodsById(data, r.goodsId)?.name || "", r.price * r.qty])])}><HardDrive size={14} /></button>
        <NativeSelect value={shopId} onChange={setShop} options={[{ value: "", label: "Filter Toko" }, ...data.shops.filter((s) => !s.deletedAt).map((s) => ({ value: s.id, label: s.name }))]} />
        <NativeSelect value={diff} onChange={setDiff} options={[{ value: "all", label: "Filter Selisih" }, { value: "ada", label: "Ada Selisih" }, { value: "nol", label: "Tanpa Selisih" }]} />
        <button className="btn btn-cyan" type="button" onClick={() => setAdd(true)}>Tambah Data</button>
      </div>
      <div className="sum-row"><div className="sum-box"><div className="k">Total Harga</div><Money value={total} /></div><div className="sum-box"><div className="k">Selisih</div><Money value={sel} /></div></div>
      <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100]} defaultPageSize={25} footer="en" empty="No data available in table" resetKey={from + to + shopId + diff} />
      <PurchaseModal open={add || !!edit} purchase={edit} projectId={projectId} operator={op} onClose={() => { setAdd(false); setEdit(null); }} onSave={(row) => { save(row); toast("Pembelian disimpan"); setAdd(false); setEdit(null); }} />
      <Modal open={!!view} title="Gambar Barang" onClose={() => setView(null)}>
        <div className="panel"><strong>{view ? goodsById(data, view.goodsId)?.name : ""}</strong><div className="hint">{view ? shopName(data, view.shopId) : ""} · {view ? rp(view.price) : ""}</div></div>
      </Modal>
    </div>
  );
}

function PurchaseModal({ open, purchase, projectId, operator, onClose, onSave }: { open: boolean; purchase: Purchase | null; projectId: string; operator: string; onClose: () => void; onSave: (r: Omit<Purchase, "deletedAt" | "id"> & { id?: string }) => void }) {
  const data = useEproyek();
  return (
    <Modal open={open} title={purchase ? "Edit Data Pembelian" : "Tambah Data Baru"} onClose={onClose}>
      <BuyFields
        key={purchase?.id || "new"}
        date0={purchase?.date || todayISO()}
        shop0={purchase?.shopId || ""}
        goods0={purchase?.goodsId || ""}
        price0={purchase ? String(purchase.price) : ""}
        qty0={purchase ? String(purchase.qty) : ""}
        note0={purchase?.note || ""}
        shops={data.shops.filter((s) => !s.deletedAt)}
        goods={data.goods.filter((g) => !g.deletedAt)}
        onSave={(v) => {
          const g = data.goods.find((x) => x.id === v.goodsId);
          onSave({ id: purchase?.id, projectId, date: v.date, shopId: v.shopId, goodsId: v.goodsId, basePrice: g?.buyPrice || v.price, price: v.price, qty: v.qty, note: v.note, operator: purchase?.operator || operator });
        }}
      />
    </Modal>
  );
}

function BuyFields(props: {
  date0: string; shop0: string; goods0: string; price0: string; qty0: string; note0: string;
  shops: { id: string; name: string }[]; goods: { id: string; shopId: string; name: string; buyPrice: number }[];
  onSave: (v: { date: string; shopId: string; goodsId: string; price: number; qty: number; note: string }) => void;
}) {
  const [date, setDate] = useState(props.date0);
  const [shopId, setShop] = useState(props.shop0);
  const [goodsId, setGoods] = useState(props.goods0);
  const [price, setPrice] = useState(props.price0);
  const [qty, setQty] = useState(props.qty0);
  const [note, setNote] = useState(props.note0);
  const opts = props.goods.filter((g) => g.shopId === shopId).map((g) => ({ value: g.id, label: g.name }));
  return (
    <>
      <Field label="Tanggal Transaksi"><TextInput type="date" value={date} onChange={setDate} /></Field>
      <Field label="Nama Toko"><NativeSelect value={shopId} onChange={(v) => { setShop(v); setGoods(""); }} options={[{ value: "", label: "-- Pilih Toko --" }, ...props.shops.map((s) => ({ value: s.id, label: s.name }))]} /></Field>
      <Field label="Nama Barang"><Select2 value={goodsId} onChange={setGoods} options={opts} placeholder="--- Pilih Nama Toko Terlebih Dahulu ---" /></Field>
      <Field label="Harga Bell"><TextInput value={price} onChange={setPrice} /></Field>
      <Field label="Qty"><TextInput value={qty} onChange={setQty} /></Field>
      <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => props.onSave({ date, shopId, goodsId, price: parseMoney(price), qty: Number(qty) || 0, note })}>Simpan</button>
    </>
  );
}

function TabGaji({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const save = useEproyek((s) => s.savePayroll);
  const remove = useEproyek((s) => s.deletePayroll);
  const toast = useUi((s) => s.toast);
  const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [tipe, setTipe] = useState("Semua");
  const [add, setAdd] = useState(false);
  const assigns = projectAssignments(data, projectId);
  let rows = projectPayroll(data, projectId).filter((r) => inRange(r.date, from, to));
  if (tipe !== "Semua") rows = rows.filter((r) => assigns.find((a) => a.id === r.assignmentId)?.empType === tipe);
  const sum = gajiSummary(rows);
  const cols: Col<(typeof rows)[number]>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA TUKANG", render: (r) => {
      const a = assigns.find((x) => x.id === r.assignmentId);
      return a ? memberById(data, a.memberId)?.name || "-" : "-";
    } },
    { key: "tipe", header: "TIPE KARYAWAN", render: (r) => assigns.find((a) => a.id === r.assignmentId)?.empType || "-" },
    { key: "kat", header: "KATEGORI", render: (r) => assigns.find((a) => a.id === r.assignmentId)?.category || "-" },
    { key: "tol", header: "TOLERANSI", render: (r) => assigns.find((a) => a.id === r.assignmentId)?.tolerance ?? "-" },
    { key: "tol2", header: "TOLERANSI TAMBAHAN", render: (r) => assigns.find((a) => a.id === r.assignmentId)?.extraTolerance ?? "-" },
    { key: "addr", header: "ALAMAT", render: (r) => memberById(data, assigns.find((a) => a.id === r.assignmentId)?.memberId || "")?.address || "-" },
    { key: "gaji", header: "TOTAL GAJI", align: "right", render: (r) => <Money value={r.kind === "Gaji" ? r.amount : 0} /> },
    { key: "hut", header: "TOTAL HUTANG", align: "right", render: (r) => <Money value={r.kind === "Hutang" ? r.amount : 0} /> },
    { key: "sel", header: "SELISIH", align: "right", render: (r) => <Money value={r.kind === "Gaji" ? r.amount : -r.amount} /> },
    { key: "act", header: "ACTION", align: "right", render: (r) => (
      <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(r.id))}><Trash2 size={14} /></button>
    ) },
  ];
  return (
    <div>
      <div className="sum-row">
        <div className="sum-box"><div className="k">Total Gaji</div><Money value={sum.gaji} /></div>
        <div className="sum-box"><div className="k">Total Hutang</div><Money value={sum.hutang} /></div>
        <div className="sum-box"><div className="k">Selisih</div><Money value={sum.selisih} /></div>
      </div>
      <div className="filters">
        <Field label="Dari"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="Sampai"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <NativeSelect value={tipe} onChange={setTipe} options={["Semua", "Borongan", "Bulanan", "Harian"].map((t) => ({ value: t, label: t }))} />
        <button className="btn btn-cyan" type="button" onClick={() => setAdd(true)}>Tambah Data</button>
      </div>
      <DataTable rows={rows} columns={cols} pageSizes={[10, 25, 50]} defaultPageSize={10} footer="en" empty="No data available in table" resetKey={from + to + tipe} />
      <GajiModal open={add} projectId={projectId} operator={op} onClose={() => setAdd(false)} onSave={(row) => { save(row); toast("Gaji disimpan"); setAdd(false); }} />
    </div>
  );
}

function GajiModal({ open, projectId, operator, onClose, onSave }: { open: boolean; projectId: string; operator: string; onClose: () => void; onSave: (r: { projectId: string; date: string; amount: number; kind: "Gaji" | "Hutang"; method: "Cash" | "Transfer"; assignmentId: string; note: string; operator: string }) => void }) {
  const data = useEproyek();
  const assigns = projectAssignments(data, projectId);
  const [date, setDate] = useState(todayISO());
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<"Gaji" | "Hutang">("Gaji");
  const [method, setMethod] = useState<"Cash" | "Transfer">("Cash");
  const [assignmentId, setA] = useState("");
  const [note, setNote] = useState("");
  return (
    <Modal open={open} title="Tambah Data Baru" onClose={onClose}>
      <Field label="Tanggal Transaksi"><TextInput type="date" value={date} onChange={setDate} /></Field>
      <Field label="Nominal"><TextInput value={amount} onChange={setAmount} /></Field>
      <Field label="Jenis Transaksi"><NativeSelect value={kind} onChange={(v) => setKind(v as "Gaji" | "Hutang")} options={[{ value: "Gaji", label: "Gaji" }, { value: "Hutang", label: "Hutang" }]} /></Field>
      <Field label="Type Transaksi"><NativeSelect value={method} onChange={(v) => setMethod(v as "Cash" | "Transfer")} options={[{ value: "Cash", label: "Cash" }, { value: "Transfer", label: "Transfer" }]} /></Field>
      <Field label="Nama Tukang"><Select2 value={assignmentId} onChange={setA} placeholder="Nama - Alamat" options={assigns.map((a) => ({ value: a.id, label: assignmentLabel(data, a) }))} /></Field>
      <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => assignmentId && onSave({ projectId, date, amount: parseMoney(amount), kind, method, assignmentId, note, operator })}>Simpan</button>
    </Modal>
  );
}

function TabBiaya({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const save = useEproyek((s) => s.saveCost);
  const remove = useEproyek((s) => s.deleteCost);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const op = data.users.find((u) => u.id === data.sessionUserId)?.username || "-";
  const [q, setQ] = useState("");
  const [add, setAdd] = useState(false);
  const rows = projectCosts(data, projectId).filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="tool-row" style={{ marginBottom: 8 }}>
        <button className="btn btn-cyan" type="button" onClick={() => setAdd(true)}>Tambah Data</button>
        <button className="btn btn-blue" type="button" onClick={() => exp.pdf("biaya-lain.pdf", "Biaya Lain", rows.map((r) => `${r.name} ${r.cost * r.qty}`))}>Export</button>
        <button className="btn btn-green" type="button" onClick={() => exp.drive("Biaya Lain", "biaya-lain.xlsx", [["Tanggal", "Nama", "Total"], ...rows.map((r) => [r.date, r.name, r.cost * r.qty])])}>Drive</button>
      </div>
      <SearchBox value={q} onChange={setQ} placeholder="Search" />
      <DataTable
        rows={rows}
        columns={[
          { key: "no", header: "NO", render: (_r, i) => i + 1 },
          { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
          { key: "name", header: "NAMA TRANSAKSI", render: (r) => r.name },
          { key: "cost", header: "BIAYA", align: "right", render: (r) => <Money value={r.cost} /> },
          { key: "qty", header: "QTY", render: (r) => r.qty },
          { key: "tot", header: "TOTAL", align: "right", render: (r) => <Money value={r.cost * r.qty} /> },
          { key: "note", header: "CATATAN", render: (r) => r.note },
          { key: "act", header: "ACTION", align: "right", render: (r) => <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(r.id))}><Trash2 size={14} /></button> },
        ]}
        pageSizes={[10, 25, 50, 100]}
        defaultPageSize={25}
        footer="en"
        empty="No data available in table"
        resetKey={q}
      />
      <CostModal open={add} onClose={() => setAdd(false)} onSave={(v) => { save({ ...v, projectId, operator: op }); toast("Biaya disimpan"); setAdd(false); }} />
    </div>
  );
}

function CostModal({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (v: { date: string; name: string; cost: number; qty: number; note: string }) => void }) {
  const [date, setDate] = useState(`${todayISO()}T08:00`);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [qty, setQty] = useState("1");
  const [note, setNote] = useState("");
  return (
    <Modal open={open} title="Tambah Data" onClose={onClose}>
      <Field label="Tanggal Transaksi"><input className="control" type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
      <Field label="Nama Transaksi"><TextInput value={name} onChange={setName} /></Field>
      <Field label="Biaya"><TextInput value={cost} onChange={setCost} /></Field>
      <Field label="Qty"><TextInput value={qty} onChange={setQty} /></Field>
      <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => name && onSave({ date, name, cost: parseMoney(cost), qty: Number(qty) || 0, note })}>Simpan</button>
    </Modal>
  );
}

function TabNota({ projectId }: { projectId: string }) {
  const notas = useEproyek((s) => s.notas).filter((n) => n.projectId === projectId && !n.deletedAt);
  const save = useEproyek((s) => s.saveNota);
  const remove = useEproyek((s) => s.deleteNota);
  const toast = useUi((s) => s.toast);
  const [add, setAdd] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState("");
  return (
    <div>
      <div className="panel-h"><div><strong>Data Nota</strong><div className="hint">Berikut adalah data nota</div></div><button className="btn btn-cyan" type="button" onClick={() => setAdd(true)}>Tambah Nota</button></div>
      <div className="gallery">
        {notas.map((n) => (
          <div key={n.id}>
            <img src={n.image} alt={n.note || "nota"} />
            <div className="note-cap">{n.note} · {fmtDate(n.date)}</div>
            <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(n.id))}><Trash2 size={14} /></button>
          </div>
        ))}
      </div>
      {notas.length === 0 ? <div className="empty">Belum ada nota.</div> : null}
      <Modal open={add} title="Tambah Data Nota" onClose={() => setAdd(false)}>
        <Field label="Input Nota"><input className="control" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} /></Field>
        <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
        <button className="btn btn-green-d btn-block" type="button" onClick={() => {
          if (!file) { toast("Pilih gambar nota"); return; }
          void readImageFile(file).then((image) => {
            save({ projectId, image, note, date: todayISO() });
            toast("Nota disimpan");
            setAdd(false);
            setNote("");
            setFile(null);
          });
        }}>Simpan</button>
      </Modal>
    </div>
  );
}

function TabInv({ projectId }: { projectId: string }) {
  const data = useEproyek();
  const save = useEproyek((s) => s.saveInventory);
  const remove = useEproyek((s) => s.deleteInventory);
  const addPhoto = useEproyek((s) => s.addInventoryPhoto);
  const exp = useExports();
  const toast = useUi((s) => s.toast);
  const [add, setAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [photoId, setPhotoId] = useState<string | null>(null);
  const rows = data.inventories.filter((r) => r.projectId === projectId && !r.deletedAt);
  const edit = rows.find((r) => r.id === editId) || null;
  const photo = data.inventories.find((r) => r.id === photoId) || null;
  return (
    <div>
      <div className="tool-row" style={{ marginBottom: 8 }}>
        <button className="btn btn-cyan" type="button" onClick={() => setAdd(true)}>Tambah Data</button>
        <button className="btn btn-green" type="button" onClick={() => exp.drive("Inventaris Project", "inventaris-project.xlsx", [["Tanggal", "Barang", "Jumlah"], ...rows.map((r) => [r.date, r.name, r.qty])])}>Drive</button>
      </div>
      <DataTable
        rows={rows}
        columns={[
          { key: "no", header: "NO", render: (_r, i) => i + 1 },
          { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
          { key: "name", header: "NAMA BARANG", render: (r) => r.name },
          { key: "qty", header: "JUMLAH", render: (r) => r.qty },
          { key: "cond", header: "KONDISI", render: (r) => r.condition },
          { key: "note", header: "CATATAN", render: (r) => r.note },
          { key: "act", header: "ACTION", align: "right", render: (r) => (
            <div className="acts">
              <button className="icon-btn green" type="button" aria-label="Foto" onClick={() => setPhotoId(r.id)}><ImageIcon size={14} /></button>
              <button className="icon-btn blue" type="button" aria-label="Edit" onClick={() => setEditId(r.id)}><Pencil size={14} /></button>
              <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(r.id))}><Trash2 size={14} /></button>
            </div>
          ) },
        ]}
        pageSizes={[10, 25, 50]}
        defaultPageSize={10}
        footer="en"
        empty="No data available in table"
      />
      <InventoryForm open={add || !!edit} title={edit ? "Edit Data Inventaris" : "Tambah Data Inventaris"} initial={edit} projects={[]} onClose={() => { setAdd(false); setEditId(null); }} onSave={(row) => { save({ ...row, projectId }); toast("Inventaris disimpan"); setAdd(false); setEditId(null); }} />
      <Modal open={!!photo} title="List Data Foto" onClose={() => setPhotoId(null)}>
        <PhotoAdd onSave={(image, note) => photo && addPhoto(photo.id, image, note)} photos={photo?.photos || []} />
      </Modal>
    </div>
  );
}

function PhotoAdd({ photos, onSave }: { photos: { id: string; image: string; note: string }[]; onSave: (image: string, note: string) => void }) {
  const toast = useUi((s) => s.toast);
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  return (
    <>
      <Field label="Input Foto"><input className="control" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} /></Field>
      <Field label="Catatan Foto"><TextArea value={note} onChange={setNote} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => {
        if (!file) return;
        void readImageFile(file).then((image) => { onSave(image, note); toast("Foto disimpan"); setNote(""); });
      }}>Simpan</button>
      <div className="gallery">{photos.map((p) => <img key={p.id} src={p.image} alt={p.note || "foto"} />)}</div>
      {photos.length === 0 ? <div className="empty">Tidak ada foto yang tersimpan</div> : null}
    </>
  );
}

function TabOut({ projectId, budget }: { projectId: string; budget: number }) {
  const data = useEproyek();
  const spend = spendOf(data, projectId);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const rows = [
    { name: "Barang", total: spend.barang },
    { name: "Pengeluaran", total: spend.pengeluaran },
    { name: "Absensi", total: spend.absensi },
    { name: "Biaya Lain", total: spend.biaya },
    { name: "Overtime", total: spend.overtime },
  ];
  const over = spend.total > budget;
  return (
    <div>
      <div className="filters">
        <Field label="Dari"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="Sampai"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <button className="btn btn-ghost" type="button" onClick={() => { setFrom(""); setTo(""); }}>Reset</button>
      </div>
      <div className="sum-row">
        <div className="sum-box"><div className="k">BUDGET PROYEK</div><Money value={budget} /></div>
        <div className="sum-box"><div className="k">TOTAL TERPAKAI</div><span className={over ? "neg" : undefined}><Money value={spend.total} /></span></div>
        <div className="sum-box"><div className="k">SISA BUDGET</div><Money value={budget - spend.total} /></div>
      </div>
      <DataTable
        rows={rows}
        columns={[
          { key: "kat", header: "KATEGORI", render: (r) => r.name },
          { key: "tot", header: "TOTAL", align: "right", render: (r) => <Money value={r.total} /> },
          { key: "act", header: "ACTION", align: "right", render: (r) => <button className="btn btn-blue" type="button" onClick={() => setCat(r.name)}>Detail</button> },
        ]}
        pageSizes={[10, 25]}
        defaultPageSize={10}
        footer="en"
        empty="No data available in table"
      />
      <OutModal projectId={projectId} cat={cat} from={from} to={to} onClose={() => setCat(null)} />
    </div>
  );
}

function OutModal({ projectId, cat, from, to, onClose }: { projectId: string; cat: string | null; from: string; to: string; onClose: () => void }) {
  const data = useEproyek();
  const toast = useUi((s) => s.toast);
  const removePurchase = useEproyek((s) => s.deletePurchase);
  const purchases = projectPurchases(data, projectId).filter((r) => inRange(r.date, from, to));
  const payroll = projectPayroll(data, projectId).filter((r) => r.kind === "Gaji" && inRange(r.date, from, to));
  const absensi = projectAttendance(data, projectId).filter((r) => inRange(r.date, from, to));
  const biaya = projectCosts(data, projectId).filter((r) => inRange(r.date, from, to));
  const ots = projectOvertime(data, projectId).filter((r) => inRange(r.date, from, to));
  type Row = { date: string; name: string; kategori: string; qty: number; harga: number; total: number; note: string; operator: string; action?: ReactNode };
  let rows: Row[] = [];
  if (cat === "Barang") {
    rows = purchases.map((r) => ({
      date: r.date, name: goodsById(data, r.goodsId)?.name || "-", kategori: shopName(data, r.shopId), qty: r.qty, harga: r.price, total: r.price * r.qty, note: r.note, operator: r.operator,
      action: (
        <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && removePurchase(r.id))}><Trash2 size={14} /></button>
      ),
    }));
  } else if (cat === "Pengeluaran") {
    rows = payroll.map((r) => ({
      date: r.date,
      name: memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-",
      kategori: r.method,
      qty: 1,
      harga: r.amount,
      total: r.amount,
      note: r.note,
      operator: r.operator,
      action: <button className="icon-btn yellow" type="button" aria-label="Kunci" onClick={() => toast(`Transaksi terkunci: ${r.method} · ${r.operator}`)}><KeyRound size={14} /></button>,
    }));
  } else if (cat === "Absensi") {
    rows = absensi.map((r) => ({
      date: r.date,
      name: memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-",
      kategori: "From APP Absen",
      qty: 1,
      harga: r.nominal,
      total: r.totalGaji,
      note: r.status,
      operator: "-",
    }));
  } else if (cat === "Biaya Lain") {
    rows = biaya.map((r) => ({ date: r.date, name: r.name, kategori: "Biaya Lain", qty: r.qty, harga: r.cost, total: r.cost * r.qty, note: r.note, operator: r.operator }));
  } else if (cat === "Overtime") {
    rows = ots.map((r) => ({ date: r.date, name: r.name, kategori: "From APP Absen", qty: r.qty, harga: r.price, total: r.price * r.qty, note: r.note, operator: r.operator || "-" }));
  }
  return (
    <Modal open={!!cat} title={cat || ""} onClose={onClose} wide>
      <DataTable
        rows={rows}
        columns={[
          { key: "date", header: "Tanggal", render: (r) => fmtDate(r.date) },
          { key: "name", header: "Nama", render: (r) => r.name },
          { key: "kat", header: "Kategori", render: (r) => r.kategori },
          { key: "qty", header: "Qty", render: (r) => r.qty },
          { key: "harga", header: "Harga", align: "right", render: (r) => <Money value={r.harga} /> },
          { key: "tot", header: "Total", align: "right", render: (r) => <Money value={r.total} /> },
          { key: "note", header: "Catatan", render: (r) => r.note },
          { key: "op", header: "Operator", render: (r) => r.operator },
          { key: "act", header: "ACTION", render: (r) => r.action || "—" },
        ]}
        pageSizes={[50, 100]}
        defaultPageSize={50}
        footer="en"
        empty="No data available in table"
      />
    </Modal>
  );
}

