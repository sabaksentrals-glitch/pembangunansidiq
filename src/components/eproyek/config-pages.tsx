import { useState } from "react";
import { Banknote, Box, Check, Cloud, FileDown, FileText, HardDrive, MessageCircle, RefreshCw, Table2, Trash2, Unplug, UserRound } from "lucide-react";
import {
  alive,
  goodsById,
  memberById,
  projectName,
  shopName,
} from "@/lib/eproyek/calc";
import { fmtDate, fmtDateTime, inRange, todayISO } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import { useExports } from "./export-actions";
import { confirmDelete, DataTable, Field, Money, TextArea, TextInput, useGo, useTitle } from "./ui";

export function ReportPage() {
  useTitle("Laporan | eProyek");
  const go = useGo();
  const [open, setOpen] = useState(false);
  const [from, setFrom] = useState(todayISO());
  const [to, setTo] = useState(todayISO());
  const [shown, setShown] = useState(false);
  const tombstones = useEproyek((s) => s.tombstones);
  const rows = tombstones.filter((t) => inRange(t.deletedAt, from, to));
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Laporan</h1>
          <p className="page-sub">Berikut adalah data laporan yang ada di eProyek.</p>
        </div>
      </div>
      <div className="report-grid">
        <button className={`choice${open ? " on" : ""}`} type="button" onClick={() => setOpen((v) => !v)}>
          Laporan Data Dihapus
          <span className="tint-ico red"><Trash2 size={16} /></span>
        </button>
        <button className="choice" type="button" onClick={() => go("/verification")}>
          Data Verifikasi
          <span className="tint-ico green"><Check size={16} /></span>
        </button>
      </div>
      {open ? (
        <section className="panel" style={{ marginTop: 12 }}>
          <div className="filters">
            <Field label="Tanggal Mulai"><TextInput type="date" value={from} onChange={setFrom} /></Field>
            <Field label="Tanggal Akhir"><TextInput type="date" value={to} onChange={setTo} /></Field>
            <button className="btn btn-indigo" type="button" onClick={() => setShown(true)}>Cari Data</button>
          </div>
          <h3>Detail Data</h3>
          {shown ? (
            <DataTable
              rows={rows}
              columns={[
                { key: "no", header: "NO", render: (_r, i) => i + 1 },
                { key: "waktu", header: "WAKTU", render: (r) => fmtDateTime(r.deletedAt) },
                { key: "ent", header: "DATA", render: (r) => r.entity },
                { key: "label", header: "NAMA", render: (r) => r.label },
                { key: "det", header: "DETAIL", render: (r) => r.detail },
              ]}
              pageSizes={[10, 25, 50]}
              defaultPageSize={25}
              footer="id"
              empty="Tidak ada data dihapus pada rentang ini."
              resetKey={from + to + String(shown)}
            />
          ) : (
            <div className="empty">Pilih rentang lalu tekan Cari Data.</div>
          )}
        </section>
      ) : null}
    </div>
  );
}

export function VerificationPage() {
  useTitle("Verifikasi | eProyek");
  const data = useEproyek();
  const [cat, setCat] = useState<string | null>(null);
  const cards = [
    { id: "karyawan", label: "Data Karyawan", icon: <UserRound size={16} /> },
    { id: "barang", label: "Data Barang", icon: <Box size={16} /> },
    { id: "gaji", label: "Data Gaji", icon: <Banknote size={16} /> },
    { id: "nota", label: "Data Nota", icon: <FileText size={16} /> },
    { id: "absensi", label: "Data Absensi", icon: <Table2 size={16} /> },
  ];
  const karyawan = alive(data.assignments).filter((a) => a.pendingVerify);
  const barang = alive(data.goods).filter((g) => g.pendingVerify);
  const gaji = alive(data.payrolls).filter((p) => p.pendingVerify);
  const nota = alive(data.notas).filter((n) => n.pendingVerify);
  const absensi = alive(data.attendances).filter((a) => a.pendingVerify);
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Verifikasi</h1>
          <p className="page-sub">Berikut adalah data verifikasi yang ada di eProyek.</p>
        </div>
      </div>
      <div className="ver-grid">
        {cards.map((c) => (
          <button key={c.id} className={`choice${cat === c.id ? " on" : ""}`} type="button" onClick={() => setCat(c.id)}>
            {c.label}
            <span className="tint-ico teal">{c.icon}</span>
          </button>
        ))}
      </div>
      {cat ? (
        <section className="panel" style={{ marginTop: 12 }}>
          <div className="panel-h">Detail Data</div>
          {cat === "karyawan" ? (
            <DataTable rows={karyawan} columns={[
              { key: "no", header: "NO", render: (_r, i) => i + 1 },
              { key: "name", header: "NAMA", render: (r) => memberById(data, r.memberId)?.name || "-" },
              { key: "proj", header: "PROJECT", render: (r) => projectName(data, r.projectId) },
              { key: "kat", header: "KATEGORI", render: (r) => r.category },
              { key: "tipe", header: "TIPE", render: (r) => r.empType },
              { key: "nom", header: "NOMINAL", render: (r) => <Money value={r.nominal} /> },
              { key: "wa", header: "WHATSAPP", render: (r) => memberById(data, r.memberId)?.whatsapp || "-" },
            ]} pageSizes={[10, 25, 50]} defaultPageSize={25} footer="id" empty="Tidak ada data." />
          ) : null}
          {cat === "barang" ? (
            <DataTable rows={barang} columns={[
              { key: "no", header: "NO", render: (_r, i) => i + 1 },
              { key: "toko", header: "TOKO", render: (r) => shopName(data, r.shopId) },
              { key: "name", header: "NAMA", render: (r) => r.name },
              { key: "uom", header: "SATUAN", render: (r) => r.uom },
              { key: "harga", header: "HARGA BELI", render: (r) => <Money value={r.buyPrice} /> },
            ]} pageSizes={[10, 25, 50]} defaultPageSize={25} footer="id" empty="Tidak ada data." />
          ) : null}
          {cat === "gaji" ? (
            <DataTable rows={gaji} columns={[
              { key: "no", header: "NO", render: (_r, i) => i + 1 },
              { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
              { key: "tukang", header: "TUKANG", render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-" },
              { key: "jenis", header: "JENIS", render: (r) => r.kind },
              { key: "nom", header: "NOMINAL", render: (r) => <Money value={r.amount} /> },
              { key: "met", header: "METODE", render: (r) => r.method },
            ]} pageSizes={[10, 25, 50]} defaultPageSize={25} footer="id" empty="Tidak ada data." />
          ) : null}
          {cat === "nota" ? (
            <DataTable rows={nota} columns={[
              { key: "no", header: "NO", render: (_r, i) => i + 1 },
              { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
              { key: "proj", header: "PROJECT", render: (r) => projectName(data, r.projectId) },
              { key: "note", header: "CATATAN", render: (r) => r.note },
              { key: "img", header: "GAMBAR", render: (r) => <img src={r.image} alt="" style={{ width: 64, height: 40, objectFit: "cover", borderRadius: 4 }} /> },
            ]} pageSizes={[10, 25, 50]} defaultPageSize={25} footer="id" empty="Tidak ada data." />
          ) : null}
          {cat === "absensi" ? (
            <DataTable rows={absensi} columns={[
              { key: "no", header: "NO", render: (_r, i) => i + 1 },
              { key: "date", header: "TANGGAL", render: (r) => fmtDate(r.date) },
              { key: "tukang", header: "TUKANG", render: (r) => memberById(data, data.assignments.find((a) => a.id === r.assignmentId)?.memberId || "")?.name || "-" },
              { key: "st", header: "STATUS", render: (r) => r.status },
              { key: "gaji", header: "TOTAL GAJI", render: (r) => <Money value={r.totalGaji} /> },
              { key: "hadir", header: "KEHADIRAN", render: (r) => r.presence },
            ]} pageSizes={[10, 25, 50]} defaultPageSize={25} footer="id" empty="Tidak ada data." />
          ) : null}
        </section>
      ) : null}
      <span style={{ display: "none" }}>{goodsById(data, "")?.name}</span>
    </div>
  );
}

export function DrivePage() {
  useTitle("Google Drive | eProyek");
  const data = useEproyek();
  const connect = useEproyek((s) => s.connectDrive);
  const disconnect = useEproyek((s) => s.disconnectDrive);
  const saveRoot = useEproyek((s) => s.saveDriveRoot);
  const push = useEproyek((s) => s.pushDrive);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const [name, setName] = useState(data.drive.rootName);
  const [rootId, setRootId] = useState(data.drive.rootId);
  const d = data.drive;
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Google Drive</h1>
          <p className="page-sub">Hubungkan akun Google Drive dan atur root folder sinkronisasi E-Project.</p>
        </div>
        <div className="tool-row">
          <button className="btn btn-blue" type="button" onClick={() => exp.drive("Ringkasan", "eproyek-ringkasan.xlsx", [["Project", "Budget"], ...alive(data.projects).map((p) => [p.name, p.budget])])}><FileDown size={14} /> Export XLSX</button>
          <button className="btn btn-ghost" type="button" onClick={() => toast(d.connected ? "Koneksi Google Drive aktif" : "Belum terhubung")}>Check Status</button>
          {d.connected ? (
            <button className="btn btn-red" type="button" onClick={() => { disconnect(); toast("Drive diputus"); }}><Unplug size={14} /> Disconnect</button>
          ) : (
            <button className="btn btn-indigo" type="button" onClick={() => { connect(); toast("Akun Google terhubung (demo)"); }}>Connect</button>
          )}
        </div>
      </div>
      <div className="split-2">
        <section className="panel">
          <div className="panel-h">Status OAuth</div>
          <div className="oauth-box">
            <span className="tint-ico green"><Cloud size={16} /></span>
            <div className="emp-fields" style={{ flexDirection: "column", alignItems: "flex-start" }}>
              <span>Terhubung: {d.connected ? "Ya" : "Tidak"}</span>
              <span>Drive Enabled: {d.enabled ? "Ya" : "Tidak"}</span>
              <span>Auth Mode: {d.authMode || "-"}</span>
              <span>Connected At: {d.connectedAt ? fmtDateTime(d.connectedAt) : "-"}</span>
              <span>Connected By: {d.connectedBy || "-"}</span>
            </div>
          </div>
        </section>
        <section className="panel drive-root">
          <div className="panel-h">Root Folder</div>
          <Field label="Nama Root Folder">
            <TextInput value={name} onChange={setName} placeholder="E-PROJECT" />
            <span className="hint">Dipakai jika root folder ID kosong dan sistem perlu membuat/mencari folder.</span>
          </Field>
          <Field label="Root Folder ID">
            <TextInput value={rootId} onChange={setRootId} placeholder="Opsional, isi ID folder Google Drive" />
            <span className="hint">Kosongkan agar sistem membuat/mencari folder berdasarkan nama.</span>
          </Field>
          <div className="tool-row">
            <button className="icon-btn green" type="button" aria-label="Simpan" onClick={() => { saveRoot(name, rootId); toast("Root folder disimpan"); }}>✓</button>
            <button className="icon-btn blue" type="button" aria-label="Folder" onClick={() => toast(name ? `Folder: ${name}` : "Nama folder kosong")}><HardDrive size={14} /></button>
          </div>
        </section>
      </div>
      <section className="panel" style={{ marginTop: 12 }}>
        <div className="panel-h">History Google Drive <button className="btn btn-ghost" type="button" onClick={() => toast("Riwayat diperbarui")}><RefreshCw size={14} /> Refresh</button></div>
        <DataTable
          rows={data.driveHistory}
          columns={[
            { key: "time", header: "Waktu", render: (r) => fmtDateTime(r.time) },
            { key: "type", header: "Tipe", render: (r) => r.type },
            { key: "file", header: "File/Report", render: (r) => r.file },
            { key: "feat", header: "Feature", render: (r) => r.feature },
            { key: "st", header: "Status", render: (r) => r.status },
            { key: "user", header: "User", render: (r) => r.user },
            { key: "link", header: "Link", render: (r) => <button className="btn btn-ghost" type="button" onClick={() => toast(`Buka ${r.file}`)}>Buka</button> },
          ]}
          pageSizes={[10, 25, 50]}
          defaultPageSize={10}
          footer="en"
          empty="Belum ada riwayat."
        />
      </section>
      <span style={{ display: "none" }}>{String(push.name)}</span>
    </div>
  );
}

export function WhatsappPage() {
  useTitle("WhatsApp Notification | eProyek");
  const data = useEproyek();
  const saveWa = useEproyek((s) => s.saveWa);
  const connect = useEproyek((s) => s.connectWa);
  const add = useEproyek((s) => s.addRecipient);
  const remove = useEproyek((s) => s.removeRecipient);
  const send = useEproyek((s) => s.sendWaTest);
  const toast = useUi((s) => s.toast);
  const [phone, setPhone] = useState(data.wa.phone);
  const [active, setActive] = useState(data.wa.active);
  const [events, setEvents] = useState(data.wa.events);
  const [name, setName] = useState("");
  const [rcp, setRcp] = useState("");
  const [msg, setMsg] = useState(`Informasi eProject\n\nEvent : Test WhatsApp Notification\nWaktu : ${fmtDateTime(new Date().toISOString())}`);
  const wa = data.wa;
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">WhatsApp Notification</h1>
          <p className="page-sub">Kirim notifikasi event eProject ke server WhatsApp yang sudah tersedia.</p>
        </div>
      </div>
      <div className="split-2">
        <div>
        <section className="panel">
          <div className="panel-h">Koneksi WhatsApp</div>
          <div className="panel" style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <div>
                <strong>Status Akun WhatsApp</strong>
                <div className="hint">{wa.connected ? "Account tersambung." : "Account belum tersambung."}</div>
              </div>
              <button className="btn btn-wa" type="button" onClick={() => {
                if (!phone.trim()) { toast("Isi nomor WhatsApp login"); return; }
                connect(phone.trim());
                toast("Akun WA tersambung (demo)");
              }}><MessageCircle size={14} /> Sambungkan Akun WA</button>
            </div>
            <Field label="Nomor WhatsApp Login"><TextInput value={phone} onChange={setPhone} placeholder="Contoh: 081234567890" /></Field>
            <div className="hint">Nomor yang akan login ke WhatsApp server. Format 08..., 62..., atau +62... diterima.</div>
          </div>
          <div className="tool-row" style={{ margin: "8px 0" }}>
            <button type="button" className={`switch${active ? " on" : ""}`} onClick={() => setActive((v) => !v)} aria-label="Aktif"><i /></button>
            <span>Aktif</span>
          </div>
          <div className="k">Event Notifikasi</div>
          <div className="two">
            {([
              ["driveOk", "Drive export berhasil"],
              ["driveFail", "Drive export gagal"],
              ["absensi", "Absensi baru"],
              ["wallet", "Transaksi wallet baru"],
              ["gaji", "Gaji diperbarui"],
            ] as const).map(([key, label]) => (
              <label key={key} className="checkline">
                <input type="checkbox" checked={events[key]} onChange={(e) => setEvents({ ...events, [key]: e.target.checked })} />
                {label}
              </label>
            ))}
          </div>
          <button className="btn btn-indigo" type="button" style={{ marginTop: 12 }} onClick={() => { saveWa({ ...wa, phone, active, events }); toast("Pengaturan disimpan"); }}>Simpan Pengaturan</button>
        </section>
        <section className="panel plain-table" style={{ marginTop: 12 }}>
          <div className="panel-h">Riwayat Pengiriman</div>
          <DataTable
            rows={data.waLogs}
            columns={[
              { key: "time", header: "Waktu", render: (r) => fmtDateTime(r.time) },
              { key: "ev", header: "Event", render: (r) => r.event },
              { key: "st", header: "Status", render: (r) => r.status },
              { key: "at", header: "Attempt", render: (r) => r.attempt },
              { key: "res", header: "Response", render: (r) => r.response },
              { key: "aksi", header: "Aksi", render: () => "—" },
            ]}
            pageSizes={[10]}
            defaultPageSize={10}
            footer="en"
            empty="Belum ada riwayat pengiriman."
            plain
          />
        </section>
        </div>
        <div>
          <section className="panel">
            <div className="panel-h">Penerima Notifikasi</div>
            <div className="wa-rcp">
              <input className="control" placeholder="Nama penerima" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="control" placeholder="081234567890" value={rcp} onChange={(e) => setRcp(e.target.value)} />
              <button className="btn btn-indigo" type="button" onClick={() => {
                if (!name.trim() || !rcp.trim()) { toast("Nama dan nomor wajib diisi"); return; }
                add(name.trim(), rcp.trim());
                setName(""); setRcp("");
              }}>+</button>
            </div>
            <DataTable
              rows={data.waRecipients}
              columns={[
                { key: "name", header: "Nama", render: (r) => r.name },
                { key: "no", header: "Nomor", render: (r) => r.phone },
                { key: "st", header: "Status", render: () => wa.connected ? "Siap" : "Menunggu" },
                { key: "aksi", header: "Aksi", render: (r) => <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && remove(r.id))}><Trash2 size={14} /></button> },
              ]}
              pageSizes={[10]}
              defaultPageSize={10}
              footer="en"
              empty="Belum ada penerima."
              plain
            />
          </section>
          <section className="panel" style={{ marginTop: 12 }}>
            <div className="panel-h">Test Kirim WhatsApp</div>
            <Field label="Pesan Test"><TextArea value={msg} onChange={setMsg} /></Field>
            <button className="btn btn-green" type="button" onClick={() => { send(msg); toast("Test masuk ke riwayat"); }}>Kirim Test</button>
          </section>
        </div>
      </div>
    </div>
  );
}
