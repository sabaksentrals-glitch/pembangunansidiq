import { useState } from "react";
import { Camera, DollarSign, FileDown, HardDrive, Pencil, Trash2, X } from "lucide-react";
import { alive, latestPrices, projectName, roleLabel, shopName } from "@/lib/eproyek/calc";
import { fmtDate, parseMoney, readImageFile, todayISO } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import type { Goods, InventoryRow, Member, Shop, AppUser } from "@/lib/eproyek/types";
import { useExports } from "./export-actions";
import { confirmDelete, DataTable, Field, Modal, Money, NativeSelect, SearchBox, Select2, TextArea, TextInput, useTitle, type Col } from "./ui";

const CONDITIONS = ["Baik", "Rusak", "Perlu Perbaikan", "Layak Pakai", "Tidak Ada"];

export function InventoryPage() {
  useTitle("Data Inventaris | eProyek");
  const data = useEproyek();
  const save = useEproyek((s) => s.saveInventory);
  const remove = useEproyek((s) => s.deleteInventory);
  const addPhoto = useEproyek((s) => s.addInventoryPhoto);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const [q, setQ] = useState("");
  const [projectId, setProjectId] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [open, setOpen] = useState<null | "add" | InventoryRow>(null);
  const [photoFor, setPhotoFor] = useState<InventoryRow | null>(null);
  const projects = alive(data.projects);
  const rows = alive(data.inventories).filter((r) => {
    if (projectId && r.projectId !== projectId) return false;
    const blob = `${r.name} ${r.note} ${projectName(data, r.projectId)}`.toLowerCase();
    return blob.includes(q.toLowerCase());
  });
  const cols: Col<InventoryRow>[] = [
    { key: "ck", header: "", render: () => <input type="checkbox" aria-label="pilih" /> },
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "date", header: "TANGGAL", sort: (r) => r.date, render: (r) => fmtDate(r.date) },
    { key: "project", header: "PROJECT", sort: (r) => projectName(data, r.projectId), render: (r) => projectName(data, r.projectId) },
    { key: "name", header: "NAMA BARANG", sort: (r) => r.name, render: (r) => r.name },
    { key: "qty", header: "JUMLAH", render: (r) => r.qty },
    { key: "cond", header: "KONDISI", render: (r) => r.condition },
    { key: "note", header: "CATATAN", render: (r) => r.note || "-" },
    {
      key: "act",
      header: "ACTIONS",
      align: "right",
      render: (r) => (
        <div className="acts">
          <button className="icon-btn green" type="button" aria-label="Foto" onClick={() => setPhotoFor(r)}>
            <Camera size={14} />
          </button>
          <button className="icon-btn blue" type="button" aria-label="Edit" onClick={() => setOpen(r)}>
            <Pencil size={14} />
          </button>
          <button
            className="icon-btn red"
            type="button"
            aria-label="Hapus"
            onClick={() => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Inventaris dihapus")))}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Data Inventaris</h1>
          <p className="page-sub">Berikut adalah data inventaris dari setiap project yang ada di eProyek.</p>
        </div>
      </div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder="Cari Barang..." />
          <div className="tool-row">
            <span className="hint">Filter By:</span>
            <NativeSelect value={projectId} onChange={setProjectId} options={[{ value: "", label: "Project" }, ...projects.map((p) => ({ value: p.id, label: p.name }))]} />
            <select className="mini" aria-label="jumlah data" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
              {[25, 50, 100, 200].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <button className="btn btn-cyan" type="button" onClick={() => setOpen("add")}>Tambah Data</button>
            <button className="icon-btn indigo" type="button" aria-label="PDF" onClick={() => exp.pdf("inventaris.pdf", "Inventaris", rows.map((r) => `${fmtDate(r.date)} ${r.name} ${r.qty}`))}><FileDown size={14} /></button>
            <button className="icon-btn green" type="button" aria-label="Drive" onClick={() => exp.drive("Inventaris", "inventaris.xlsx", [["Tanggal", "Project", "Barang", "Jumlah", "Kondisi"], ...rows.map((r) => [r.date, projectName(data, r.projectId), r.name, r.qty, r.condition])])}><HardDrive size={14} /></button>
          </div>
        </div>
        <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100, 200]} defaultPageSize={25} footer="id" empty="No data available in table" resetKey={q + projectId} controlledSize={pageSize} onControlledSize={setPageSize} showSize={false} />
      </div>
      <InventoryForm
        open={open !== null}
        title={open === "add" || open === null ? "Tambah Data Inventory" : "Edit Data Inventaris"}
        initial={open && open !== "add" ? open : null}
        projects={projects.map((p) => ({ value: p.id, label: p.name }))}
        withProject
        onClose={() => setOpen(null)}
        onSave={(row) => {
          save(row);
          toast("Inventaris disimpan");
          setOpen(null);
        }}
      />
      <PhotoModal row={photoFor} onClose={() => setPhotoFor(null)} onSave={(image, note) => photoFor && addPhoto(photoFor.id, image, note)} />
    </div>
  );
}

export function InventoryForm({
  open,
  title,
  initial,
  projects,
  withProject,
  onClose,
  onSave,
}: {
  open: boolean;
  title: string;
  initial: InventoryRow | null;
  projects: { value: string; label: string }[];
  withProject?: boolean;
  onClose: () => void;
  onSave: (row: { id?: string; projectId: string; date: string; name: string; qty: string; condition: string; note: string }) => void;
}) {
  const init = initial;
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <FormBody
        key={`${open}-${init?.id || "new"}-${init?.name || ""}`}
        date0={init?.date || todayISO()}
        project0={init?.projectId || ""}
        name0={init?.name || ""}
        qty0={init?.qty || ""}
        cond0={init?.condition || ""}
        note0={init?.note || ""}
        withProject={!!withProject}
        projects={projects}
        err=""
        onClose={onClose}
        onSubmit={(v) => {
          if (!v.name || !v.qty || !v.condition || (withProject && !v.projectId)) return;
          onSave({ id: init?.id, ...v });
        }}
      />
    </Modal>
  );
}

function FormBody(props: {
  date0: string;
  project0: string;
  name0: string;
  qty0: string;
  cond0: string;
  note0: string;
  withProject: boolean;
  projects: { value: string; label: string }[];
  err: string;
  onSubmit: (v: { projectId: string; date: string; name: string; qty: string; condition: string; note: string }) => void;
  onClose: () => void;
}) {
  const [date, setDate] = useState(props.date0 || todayISO());
  const [projectId, setProject] = useState(props.project0);
  const [name, setName] = useState(props.name0);
  const [qty, setQty] = useState(props.qty0);
  const [condition, setCond] = useState(props.cond0);
  const [note, setNote] = useState(props.note0);
  return (
    <>
      <Field label="Tanggal Transaksi">
        <TextInput type="date" value={date} onChange={setDate} />
      </Field>
      {props.withProject ? (
        <Field label="Project">
          <NativeSelect value={projectId} onChange={setProject} options={[{ value: "", label: "-- Pilih Proyek --" }, ...props.projects]} />
        </Field>
      ) : null}
      <Field label="Nama Barang">
        <TextInput value={name} onChange={setName} placeholder="Tuliskan Nama Barang" />
      </Field>
      <Field label="Jumlah Barang">
        <TextInput value={qty} onChange={setQty} placeholder="Tuliskan Jumlah Barang" />
      </Field>
      <Field label="Kondisi">
        <NativeSelect value={condition} onChange={setCond} options={[{ value: "", label: "-- Pilih Kondisi Barang --" }, ...CONDITIONS.map((c) => ({ value: c, label: c }))]} />
      </Field>
      <Field label="Catatan">
        <TextArea value={note} onChange={setNote} placeholder="Tuliskan Catatan" />
      </Field>
      {props.err ? <div className="err">{props.err}</div> : null}
      <button className="btn btn-green-d btn-block" type="button" onClick={() => props.onSubmit({ date, projectId, name: name.trim(), qty, condition, note })}>
        Simpan
      </button>
    </>
  );
}

function PhotoModal({ row, onClose, onSave }: { row: InventoryRow | null; onClose: () => void; onSave: (image: string, note: string) => void }) {
  const toast = useUi((s) => s.toast);
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const live = useEproyek((s) => s.inventories.find((i) => i.id === row?.id));
  return (
    <Modal open={!!row} title="List Data Foto" onClose={onClose}>
      <Field label="Input Foto">
        <input className="control" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      </Field>
      <Field label="Catatan Foto">
        <TextArea value={note} onChange={setNote} placeholder="Catatan foto" />
      </Field>
      <button
        className="btn btn-green-d btn-block"
        type="button"
        onClick={() => {
          if (!file) {
            toast("Pilih foto terlebih dahulu");
            return;
          }
          void readImageFile(file).then((image) => {
            onSave(image, note);
            setNote("");
            setFile(null);
            toast("Foto disimpan");
          });
        }}
      >
        Simpan
      </button>
      <div className="gallery">
        {(live?.photos.length ? live.photos : []).map((p) => (
          <div key={p.id}>
            <img src={p.image} alt={p.note || "foto"} />
            <div className="note-cap">{p.note || "-"}</div>
          </div>
        ))}
      </div>
      {!live?.photos.length ? <div className="empty">Tidak ada foto yang tersimpan</div> : null}
    </Modal>
  );
}

export function ItemPage() {
  useTitle("Data Barang | eProyek");
  const data = useEproyek();
  const save = useEproyek((s) => s.saveGoods);
  const updatePrice = useEproyek((s) => s.updateGoodsPrice);
  const remove = useEproyek((s) => s.deleteGoods);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const shops = alive(data.shops);
  const [q, setQ] = useState("");
  const [shopId, setShop] = useState("");
  const [pageSize, setPageSize] = useState(100);
  const [picked, setPicked] = useState<string[]>([]);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ shopId: "", name: "", uom: "", price: "" });
  const [edit, setEdit] = useState<Goods | null>(null);
  const [price, setPrice] = useState<Goods | null>(null);
  const rows = alive(data.goods).filter((g) => {
    if (shopId && g.shopId !== shopId) return false;
    return `${g.name} ${shopName(data, g.shopId)}`.toLowerCase().includes(q.toLowerCase());
  });
  const allOn = rows.length > 0 && rows.every((r) => picked.includes(r.id));
  const cols: Col<Goods>[] = [
    {
      key: "ck",
      header: (
        <input
          type="checkbox"
          aria-label="Pilih semua"
          checked={allOn}
          onChange={(e) => setPicked(e.target.checked ? rows.map((r) => r.id) : [])}
        />
      ),
      render: (r) => (
        <input
          type="checkbox"
          aria-label={`Pilih ${r.name}`}
          checked={picked.includes(r.id)}
          onChange={(e) => setPicked((cur) => (e.target.checked ? [...cur, r.id] : cur.filter((id) => id !== r.id)))}
        />
      ),
    },
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "shop", header: "NAMA TOKO", sort: (r) => shopName(data, r.shopId), render: (r) => shopName(data, r.shopId) },
    { key: "name", header: "NAMA BARANG", sort: (r) => r.name, render: (r) => r.name },
    { key: "uom", header: "SATUAN", render: (r) => r.uom },
    { key: "buy", header: "HARGA BELI", align: "right", sort: (r) => r.buyPrice, render: (r) => <Money value={r.buyPrice} /> },
    {
      key: "hist",
      header: "3 HARGA TERBARU",
      render: (r) => (
        <div className="price-pills">
          {latestPrices(r).map((h, i) => (
            <span className="price-pill" key={i}>
              {fmtDate(h.date)} <Money value={h.price} />
            </span>
          ))}
        </div>
      ),
    },
    {
      key: "act",
      header: "ACTIONS",
      align: "right",
      render: (r) => (
        <div className="acts">
          <button className="icon-btn blue" type="button" aria-label="Edit" onClick={() => setEdit(r)}><Pencil size={14} /></button>
          <button className="icon-btn yellow" type="button" aria-label="Harga" onClick={() => setPrice(r)}><DollarSign size={14} /></button>
          <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Barang dihapus")))}><Trash2 size={14} /></button>
        </div>
      ),
    },
  ];
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Data Barang</h1>
          <p className="page-sub">Berikut adalah data barang yang ada di eProyek.</p>
        </div>
      </div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder="Cari Barang..." />
          <div className="tool-row">
            <span className="hint">Filter By:</span>
            <NativeSelect value={shopId} onChange={setShop} options={[{ value: "", label: "Toko" }, ...shops.map((s) => ({ value: s.id, label: s.name }))]} />
            <select className="mini" aria-label="jumlah data" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
              {[25, 50, 100, 200].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <button className="btn btn-cyan" type="button" onClick={() => setAdding(true)}>Tambah Barang</button>
            <button className="icon-btn indigo" type="button" aria-label="PDF" onClick={() => exp.pdf("barang.pdf", "Data Barang", rows.map((r) => `${r.name} ${r.buyPrice}`))}><FileDown size={14} /></button>
            <button className="icon-btn green" type="button" aria-label="Drive" onClick={() => exp.drive("Barang", "barang.xlsx", [["Toko", "Barang", "Satuan", "Harga"], ...rows.map((r) => [shopName(data, r.shopId), r.name, r.uom, r.buyPrice])])}><HardDrive size={14} /></button>
          </div>
        </div>
        {adding ? (
          <div className="table-tools wrap">
            <select className="mini" value={draft.shopId} onChange={(e) => setDraft({ ...draft, shopId: e.target.value })}>
              <option value="">-- Pilih Toko --</option>
              {shops.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input className="mini" placeholder="Nama Barang" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            <input className="mini" placeholder="Satuan" value={draft.uom} onChange={(e) => setDraft({ ...draft, uom: e.target.value })} />
            <input className="mini" style={{ textAlign: "right" }} placeholder="Harga Beli" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
            <button className="icon-btn green" type="button" aria-label="Simpan" onClick={() => {
              if (!draft.shopId || !draft.name || !draft.uom || parseMoney(draft.price) <= 0) {
                toast("Lengkapi toko, nama, satuan, dan harga");
                return;
              }
              save({ shopId: draft.shopId, name: draft.name.trim(), uom: draft.uom.trim(), buyPrice: parseMoney(draft.price), priceDate: todayISO() });
              setAdding(false);
              setDraft({ shopId: "", name: "", uom: "", price: "" });
              toast("Barang disimpan");
            }}>✓</button>
            <button className="icon-btn red" type="button" aria-label="Batal" onClick={() => setAdding(false)}><X size={14} /></button>
          </div>
        ) : null}
        <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100, 200]} defaultPageSize={100} footer="id" empty="No data available in table" resetKey={q + shopId} controlledSize={pageSize} onControlledSize={setPageSize} showSize={false} />
      </div>
      <GoodsEdit goods={edit} onClose={() => setEdit(null)} />
      <PriceModal goods={price} onClose={() => setPrice(null)} onSave={(id, harga, date) => { updatePrice(id, harga, date); toast("Harga diperbarui"); setPrice(null); }} />
    </div>
  );
}

function GoodsEdit({ goods, onClose }: { goods: Goods | null; onClose: () => void }) {
  const shops = alive(useEproyek((s) => s.shops));
  const save = useEproyek((s) => s.saveGoods);
  const toast = useUi((s) => s.toast);
  const [shopId, setShop] = useState(goods?.shopId || "");
  const [name, setName] = useState(goods?.name || "");
  const [price, setPrice] = useState(goods ? String(goods.buyPrice) : "");
  const [uom, setUom] = useState(goods?.uom || "");
  const [date, setDate] = useState(todayISO());
  const [err, setErr] = useState("");
  return (
    <Modal open={!!goods} title="Edit Data Barang" onClose={onClose}>
      <Editor
        key={goods?.id || "x"}
        shopId0={goods?.shopId || shopId}
        name0={goods?.name || name}
        price0={goods ? String(goods.buyPrice) : price}
        uom0={goods?.uom || uom}
        shops={shops.map((s) => ({ value: s.id, label: s.name }))}
        oldPrice={goods?.buyPrice || 0}
        onSave={(v) => {
          if (!goods) return;
          if (v.buy !== goods.buyPrice && !v.date) {
            setErr("Wajib diisi jika harga beli berubah.");
            return;
          }
          save({ id: goods.id, shopId: v.shopId, name: v.name, uom: v.uom, buyPrice: v.buy, priceDate: v.date });
          toast("Barang disimpan");
          onClose();
        }}
      />
      {err ? <div className="err">{err}</div> : null}
      <span style={{ display: "none" }}>{date}{setDate.name}{setShop.name}{setName.name}{setPrice.name}{setUom.name}</span>
    </Modal>
  );
}

function Editor({
  shopId0,
  name0,
  price0,
  uom0,
  shops,
  oldPrice,
  onSave,
}: {
  shopId0: string;
  name0: string;
  price0: string;
  uom0: string;
  shops: { value: string; label: string }[];
  oldPrice: number;
  onSave: (v: { shopId: string; name: string; uom: string; buy: number; date: string }) => void;
}) {
  const [shopId, setShop] = useState(shopId0);
  const [name, setName] = useState(name0);
  const [price, setPrice] = useState(price0);
  const [uom, setUom] = useState(uom0);
  const [date, setDate] = useState(todayISO());
  const buy = parseMoney(price);
  return (
    <>
      <Field label="Nama Toko"><NativeSelect value={shopId} onChange={setShop} options={shops} /></Field>
      <Field label="Nama Item"><TextInput value={name} onChange={setName} /></Field>
      <Field label="Harga Beli"><TextInput value={price} onChange={setPrice} /></Field>
      <Field label="Satuan"><TextInput value={uom} onChange={setUom} /></Field>
      <Field label="Tanggal Harga">
        <TextInput type="date" value={date} onChange={setDate} />
      </Field>
      <div className="hint">Wajib diisi jika harga beli berubah.</div>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => onSave({ shopId, name: name.trim(), uom: uom.trim(), buy, date: buy !== oldPrice ? date : date })}>Simpan</button>
    </>
  );
}

function PriceModal({ goods, onClose, onSave }: { goods: Goods | null; onClose: () => void; onSave: (id: string, price: number, date: string) => void }) {
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(todayISO());
  return (
    <Modal open={!!goods} title="Update Harga Barang" onClose={onClose}>
      <div className="panel" style={{ background: "#1d4ed8", color: "white" }}>
        <strong>{goods?.name}</strong>
        <div>Harga saat ini: {goods ? <Money value={goods.buyPrice} /> : null}</div>
      </div>
      <Field label="Harga Baru"><TextInput value={price} onChange={setPrice} placeholder="Tuliskan Harga Baru" /></Field>
      <Field label="Tanggal Harga"><TextInput type="date" value={date} onChange={setDate} /></Field>
      <button className="btn btn-indigo btn-block" type="button" onClick={() => goods && parseMoney(price) > 0 && onSave(goods.id, parseMoney(price), date)}>Update Harga</button>
    </Modal>
  );
}

export function StorePage() {
  useTitle("Data Toko | eProyek");
  const data = useEproyek();
  const save = useEproyek((s) => s.saveShop);
  const remove = useEproyek((s) => s.deleteShop);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Shop | "add" | null>(null);
  const rows = alive(data.shops).filter((s) => `${s.name} ${s.address} ${s.phone}`.toLowerCase().includes(q.toLowerCase()));
  const cols: Col<Shop>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA TOKO", sort: (r) => r.name, render: (r) => r.name },
    { key: "addr", header: "ALAMAT", render: (r) => r.address },
    { key: "contact", header: "KONTAK", render: (r) => r.contact },
    { key: "phone", header: "TELEPON", render: (r) => r.phone },
    { key: "act", header: "ACTIONS", align: "right", render: (r) => (
      <div className="acts">
        <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => setEdit(r)}><Pencil size={14} /></button>
        <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Toko dihapus")))}><Trash2 size={14} /></button>
      </div>
    ) },
  ];
  return (
    <CrudPage
      title="Data Toko"
      sub="Berikut adalah data toko yang ada di eProyek."
      q={q}
      setQ={setQ}
      placeholder="Cari Toko..."
      addLabel="Tambah Toko"
      onAdd={() => setEdit("add")}
      onPdf={() => exp.pdf("toko.pdf", "Data Toko", rows.map((r) => r.name))}
      onDrive={() => exp.drive("Toko", "toko.xlsx", [["Nama", "Alamat", "Kontak", "Telepon"], ...rows.map((r) => [r.name, r.address, r.contact, r.phone])])}
      rows={rows}
      cols={cols}
      pageSizes={[25, 50, 100]}
      defaultPageSize={50}
    >
      <ShopForm shop={edit} onClose={() => setEdit(null)} onSave={(row) => { save(row); toast("Toko disimpan"); setEdit(null); }} />
    </CrudPage>
  );
}

function ShopForm({ shop, onClose, onSave }: { shop: Shop | "add" | null; onClose: () => void; onSave: (r: { id?: string; name: string; address: string; contact: string; phone: string }) => void }) {
  const init = shop && shop !== "add" ? shop : null;
  return (
    <Modal open={!!shop} title={init ? "Edit Data Toko" : "Tambah Toko Baru"} onClose={onClose}>
      <ShopFields key={init?.id || "new"} init={init} onSave={onSave} />
    </Modal>
  );
}
function ShopFields({ init, onSave }: { init: Shop | null; onSave: (r: { id?: string; name: string; address: string; contact: string; phone: string }) => void }) {
  const [name, setName] = useState(init?.name || "");
  const [address, setAddress] = useState(init?.address || "");
  const [contact, setContact] = useState(init?.contact || "");
  const [phone, setPhone] = useState(init?.phone || "");
  return (
    <>
      <Field label="Nama Toko"><TextInput value={name} onChange={setName} /></Field>
      <Field label="Alamat"><TextArea value={address} onChange={setAddress} /></Field>
      <Field label="Kontak"><TextInput value={contact} onChange={setContact} /></Field>
      <Field label="Telepon"><TextInput value={phone} onChange={setPhone} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => name.trim() && onSave({ id: init?.id, name: name.trim(), address, contact, phone })}>Simpan</button>
    </>
  );
}

export function MembersPage() {
  useTitle("Data Anggota | eProyek");
  const data = useEproyek();
  const save = useEproyek((s) => s.saveMember);
  const remove = useEproyek((s) => s.deleteMember);
  const toast = useUi((s) => s.toast);
  const exp = useExports();
  const [q, setQ] = useState("");
  const [projectId, setProject] = useState("");
  const [edit, setEdit] = useState<Member | "add" | null>(null);
  const [pageSize, setPageSize] = useState(50);
  const rows = alive(data.members).filter((m) => {
    if (projectId && m.projectId !== projectId) return false;
    return `${m.name} ${m.whatsapp} ${m.address}`.toLowerCase().includes(q.toLowerCase());
  });
  const cols: Col<Member>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA", sort: (r) => r.name, render: (r) => r.name },
    { key: "project", header: "PROJECT", render: (r) => (r.projectId ? projectName(data, r.projectId) : "-") },
    { key: "wa", header: "WHATSAPP", render: (r) => r.whatsapp },
    { key: "addr", header: "ALAMAT", render: (r) => r.address },
    { key: "note", header: "CATATAN", render: (r) => r.note || "-" },
    { key: "act", header: "ACTIONS", align: "right", render: (r) => (
      <div className="acts">
        <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => setEdit(r)}><Pencil size={14} /></button>
        <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => ok && (remove(r.id), toast("Anggota dihapus")))}><Trash2 size={14} /></button>
      </div>
    ) },
  ];
  return (
    <div>
      <div className="page-head"><div><h1 className="page-title">Data Anggota</h1><p className="page-sub">Berikut adalah data anggota yang ada di eProyek.</p></div></div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder="Cari Anggota..." />
          <div className="tool-row">
            <span className="hint">Filter By:</span>
            <NativeSelect value={projectId} onChange={setProject} options={[{ value: "", label: "Project" }, ...alive(data.projects).map((p) => ({ value: p.id, label: p.name }))]} />
            <select className="mini" aria-label="jumlah data" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
              {[25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <button className="btn btn-cyan" type="button" onClick={() => setEdit("add")}>Tambah Anggota</button>
            <button className="icon-btn indigo" type="button" aria-label="PDF" onClick={() => exp.pdf("anggota.pdf", "Anggota", rows.map((r) => r.name))}><FileDown size={14} /></button>
            <button className="icon-btn green" type="button" aria-label="Drive" onClick={() => exp.drive("Anggota", "anggota.xlsx", [["Nama", "WhatsApp", "Alamat"], ...rows.map((r) => [r.name, r.whatsapp, r.address])])}><HardDrive size={14} /></button>
          </div>
        </div>
        <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100]} defaultPageSize={50} footer="id" empty="No data available in table" resetKey={q + projectId} controlledSize={pageSize} onControlledSize={setPageSize} showSize={false} />
      </div>
      <MemberForm member={edit} onClose={() => setEdit(null)} onSave={(row) => { save(row); toast("Anggota disimpan"); setEdit(null); }} />
    </div>
  );
}

function MemberForm({ member, onClose, onSave }: { member: Member | "add" | null; onClose: () => void; onSave: (r: { id?: string; name: string; whatsapp: string; address: string; note: string }) => void }) {
  const init = member && member !== "add" ? member : null;
  return (
    <Modal open={!!member} title={init ? "Edit Data Anggota" : "Tambah Anggota Baru"} onClose={onClose}>
      <MemberFields key={init?.id || "new"} init={init} onSave={onSave} />
    </Modal>
  );
}
function MemberFields({ init, onSave }: { init: Member | null; onSave: (r: { id?: string; name: string; whatsapp: string; address: string; note: string }) => void }) {
  const [name, setName] = useState(init?.name || "");
  const [whatsapp, setWa] = useState(init?.whatsapp || "");
  const [address, setAddress] = useState(init?.address || "");
  const [note, setNote] = useState(init?.note || "");
  return (
    <>
      <Field label="Nama"><TextInput value={name} onChange={setName} placeholder="Tuliskan Nama Lengkap" /></Field>
      <Field label="Whatsapp"><TextInput value={whatsapp} onChange={setWa} placeholder="Tuliskan Nomor Whatsapp" /></Field>
      <Field label="Alamat"><TextArea value={address} onChange={setAddress} /></Field>
      <Field label="Catatan"><TextArea value={note} onChange={setNote} /></Field>
      <button className="btn btn-green-d btn-block" type="button" onClick={() => name.trim() && onSave({ id: init?.id, name: name.trim(), whatsapp, address, note })}>Simpan</button>
    </>
  );
}

export function UsersPage() {
  useTitle("Data Users | eProyek");
  const data = useEproyek();
  const save = useEproyek((s) => s.saveUser);
  const remove = useEproyek((s) => s.deleteUser);
  const toast = useUi((s) => s.toast);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [edit, setEdit] = useState<AppUser | "add" | null>(null);
  const [pageSize, setPageSize] = useState(25);
  const rows = alive(data.users).filter((u) => {
    if (role && u.role !== role) return false;
    return `${u.username} ${u.phone}`.toLowerCase().includes(q.toLowerCase());
  });
  const cols: Col<AppUser>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "user", header: "USERNAME", sort: (r) => r.username, render: (r) => r.username },
    { key: "phone", header: "TELEPON", render: (r) => r.phone },
    { key: "role", header: "HAK AKSES", render: (r) => <span className={`badge ${r.role === "admin" ? "badge-red" : "badge-green"}`}>{roleLabel(r.role)}</span> },
    { key: "act", header: "ACTIONS", align: "right", render: (r) => (
      <div className="acts">
        <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => setEdit(r)}><Pencil size={14} /></button>
        <button className="icon-btn red" type="button" aria-label="Hapus" onClick={() => void confirmDelete().then((ok) => {
          if (!ok) return;
          if (r.id === data.sessionUserId) { toast("Tidak bisa menghapus akun yang sedang login"); return; }
          remove(r.id); toast("User dihapus");
        })}><Trash2 size={14} /></button>
      </div>
    ) },
  ];
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">Data Users</h1>
          <p className="page-sub">Tetapkan dan kelola peran pengguna eProyek.</p>
        </div>
      </div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder="Cari User..." />
          <div className="tool-row">
            <span className="hint">Filter By:</span>
            <NativeSelect value={role} onChange={setRole} options={[{ value: "", label: "Semua" }, { value: "admin", label: "Admin" }, { value: "staff", label: "Staff" }]} />
            <select className="mini" aria-label="jumlah data" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
              {[25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <button className="btn btn-cyan" type="button" onClick={() => setEdit("add")}>Tambah User</button>
          </div>
        </div>
        <DataTable rows={rows} columns={cols} pageSizes={[25, 50, 100]} defaultPageSize={25} footer="id" empty="No data available in table" resetKey={q + role} controlledSize={pageSize} onControlledSize={setPageSize} showSize={false} />
      </div>
      <UserForm user={edit} onClose={() => setEdit(null)} onSave={(row) => { save(row); toast("User disimpan"); setEdit(null); }} />
    </div>
  );
}

function UserForm({ user, onClose, onSave }: { user: AppUser | "add" | null; onClose: () => void; onSave: (r: { id?: string; username: string; phone: string; role: "admin" | "staff"; password: string }) => void }) {
  const init = user && user !== "add" ? user : null;
  return (
    <Modal open={!!user} title={init ? "Edit Data User" : "Tambah User Baru"} onClose={onClose}>
      <UserFields key={init?.id || "new"} init={init} onSave={onSave} />
    </Modal>
  );
}
function UserFields({ init, onSave }: { init: AppUser | null; onSave: (r: { id?: string; username: string; phone: string; role: "admin" | "staff"; password: string }) => void }) {
  const [username, setUsername] = useState(init?.username || "");
  const [phone, setPhone] = useState(init?.phone || "");
  const [role, setRole] = useState<"admin" | "staff">(init?.role || "admin");
  const [password, setPassword] = useState("");
  return (
    <>
      <Field label="Username"><TextInput icon={<span>@</span>} value={username} onChange={setUsername} /></Field>
      <Field label="Telepon"><TextInput value={phone} onChange={setPhone} /></Field>
      <Field label="Hak Akses">
        <NativeSelect value={role} onChange={(v) => setRole(v as "admin" | "staff")} options={[{ value: "admin", label: "Administrator" }, { value: "staff", label: "Staff" }]} />
      </Field>
      <Field label="Password">
        <TextInput type="password" value={password} onChange={setPassword} />
      </Field>
      {init ? <div className="err">Kosongkan Jika Tidak Ingin Merubah Password</div> : null}
      <button className="btn btn-green-d btn-block" type="button" onClick={() => {
        if (!username.trim() || (!init && !password)) return;
        onSave({ id: init?.id, username: username.trim(), phone, role, password });
      }}>Simpan</button>
    </>
  );
}

function CrudPage<T>({
  title, sub, q, setQ, placeholder, addLabel, onAdd, onPdf, onDrive, rows, cols, pageSizes, defaultPageSize, children,
}: {
  title: string; sub: string; q: string; setQ: (v: string) => void; placeholder: string; addLabel: string;
  onAdd: () => void; onPdf: () => void; onDrive: () => void; rows: T[]; cols: Col<T>[];
  pageSizes: number[]; defaultPageSize: number; children?: React.ReactNode;
}) {
  return (
    <div>
      <div className="page-head"><div><h1 className="page-title">{title}</h1><p className="page-sub">{sub}</p></div></div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder={placeholder} />
          <div className="tool-row">
            <button className="btn btn-cyan" type="button" onClick={onAdd}>{addLabel}</button>
            <button className="icon-btn indigo" type="button" aria-label="PDF" onClick={onPdf}><FileDown size={14} /></button>
            <button className="icon-btn green" type="button" aria-label="Drive" onClick={onDrive}><HardDrive size={14} /></button>
          </div>
        </div>
        <DataTable rows={rows} columns={cols} pageSizes={pageSizes} defaultPageSize={defaultPageSize} footer="id" empty="No data available in table" resetKey={q} />
      </div>
      {children}
    </div>
  );
}
