import { useEffect, useRef, useState } from "react";
import { GripVertical, User } from "lucide-react";
import { alive } from "@/lib/eproyek/calc";
import { parseMoney, todayISO } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import { Field, Modal, Select2, TextInput } from "./ui";

export function GlobalModals() {
  return (
    <>
      <ProjectModal />
      <WalletAddModal />
      <WalletSortModal />
    </>
  );
}

function ProjectModal() {
  const modal = useUi((s) => s.projectModal);
  const close = useUi((s) => s.closeProject);
  const toast = useUi((s) => s.toast);
  const projects = useEproyek((s) => s.projects);
  const users = useEproyek((s) => s.users);
  const save = useEproyek((s) => s.saveProject);
  const editing = modal && modal.mode === "edit" ? projects.find((p) => p.id === modal.id) : null;
  const [startDate, setStart] = useState(todayISO());
  const [estDate, setEst] = useState(todayISO());
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [pic, setPic] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    if (!modal) return;
    if (editing) {
      setStart(editing.startDate);
      setEst(editing.estDate);
      setName(editing.name);
      setBudget(String(editing.budget));
      setPic(editing.picUserId);
    } else {
      setStart(todayISO());
      setEst(todayISO());
      setName("");
      setBudget("");
      setPic("");
    }
    setErr("");
  }, [modal, editing]);
  const opts = alive(users).map((u) => ({ value: u.id, label: u.username }));
  return (
    <Modal open={!!modal} title={modal?.mode === "edit" ? "Edit Data Project" : "Tambah Project Baru"} onClose={close}>
      <Field label="Tanggal Mulai" required>
        <TextInput type="date" value={startDate} onChange={setStart} />
      </Field>
      <Field label="Perkiraan Selesai" required>
        <TextInput type="date" value={estDate} onChange={setEst} />
      </Field>
      <Field label="Nama Project" required>
        <TextInput value={name} onChange={setName} placeholder="Tuliskan Nama Project" />
      </Field>
      <Field label="Budget" required>
        <TextInput value={budget} onChange={setBudget} placeholder="Tuliskan Budget" />
      </Field>
      <Field label="Penanggung Jawab" required>
        <Select2 value={pic} onChange={setPic} options={opts} placeholder="--- Pilih User ---" />
      </Field>
      {err ? <div className="err">{err}</div> : null}
      <button
        className="btn btn-green-d btn-block"
        type="button"
        onClick={() => {
          if (!name.trim() || !pic || parseMoney(budget) <= 0) {
            setErr("Lengkapi nama, budget, dan penanggung jawab.");
            return;
          }
          save({
            id: editing?.id,
            name: name.trim(),
            budget: parseMoney(budget),
            startDate,
            estDate,
            picUserId: pic,
          });
          toast("Project disimpan");
          close();
        }}
      >
        Simpan
      </button>
    </Modal>
  );
}

function WalletAddModal() {
  const open = useUi((s) => s.walletAdd);
  const close = useUi((s) => s.setWalletAdd);
  const toast = useUi((s) => s.toast);
  const users = useEproyek((s) => s.users);
  const save = useEproyek((s) => s.saveWallet);
  const [name, setName] = useState("");
  const [pic, setPic] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    if (open) {
      setName("");
      setPic("");
      setErr("");
    }
  }, [open]);
  return (
    <Modal open={open} title="Tambah Dompet Baru" onClose={() => close(false)}>
      <Field label="Nama Dompet">
        <TextInput icon={<User size={16} />} value={name} onChange={setName} placeholder="Nama Dompet" />
      </Field>
      <Field label="Penanggung Jawab">
        <Select2
          value={pic}
          onChange={setPic}
          placeholder="--- Pilih Penanggung Jawab ---"
          options={alive(users).map((u) => ({ value: u.id, label: u.username }))}
        />
      </Field>
      {err ? <div className="err">{err}</div> : null}
      <button
        className="btn btn-green-d btn-block"
        type="button"
        onClick={() => {
          if (!name.trim() || !pic) {
            setErr("Nama dompet dan penanggung jawab wajib diisi.");
            return;
          }
          save({ name: name.trim(), picUserId: pic });
          toast("Dompet disimpan");
          close(false);
        }}
      >
        Simpan
      </button>
    </Modal>
  );
}

function WalletSortModal() {
  const open = useUi((s) => s.walletSort);
  const close = useUi((s) => s.setWalletSort);
  const wallets = useEproyek((s) => s.wallets);
  const save = useEproyek((s) => s.reorderWallets);
  const toast = useUi((s) => s.toast);
  const [ids, setIds] = useState<number[]>([]);
  useEffect(() => {
    if (open) {
      setIds(
        wallets
          .filter((w) => !w.deletedAt)
          .sort((a, b) => a.order - b.order || a.id - b.id)
          .map((w) => w.id),
      );
    }
  }, [open, wallets]);
  const dragFrom = useRef<number | null>(null);
  function move(from: number, to: number) {
    if (to < 0 || to >= ids.length) return;
    const next = [...ids];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    setIds(next);
  }
  return (
    <Modal open={open} title="Urutkan Dompet" onClose={() => close(false)}>
      {ids.map((id, i) => {
        const w = wallets.find((x) => x.id === id);
        if (!w) return null;
        return (
          <div
            key={id}
            className="drag-item"
            draggable
            onDragStart={(e) => {
              dragFrom.current = i;
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", String(i));
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const raw = e.dataTransfer.getData("text/plain");
              const from = raw === "" ? dragFrom.current : Number(raw);
              if (from == null || Number.isNaN(from)) return;
              move(from, i);
              dragFrom.current = null;
            }}
          >
            <GripVertical size={16} />
            <span style={{ flex: 1 }}>
              {w.name} <span className="hint">id: {w.id}</span>
            </span>
            <button className="icon-plain" type="button" onClick={() => move(i, i - 1)} aria-label="Naik">
              ↑
            </button>
            <button className="icon-plain" type="button" onClick={() => move(i, i + 1)} aria-label="Turun">
              ↓
            </button>
          </div>
        );
      })}
      <button
        className="btn btn-indigo btn-block"
        type="button"
        onClick={() => {
          save(ids);
          toast("Urutan dompet disimpan");
          close(false);
        }}
      >
        Simpan Urutan
      </button>
    </Modal>
  );
}
