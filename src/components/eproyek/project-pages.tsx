import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { doneProjects, runningProjects } from "@/lib/eproyek/calc";
import { dayDiff, fmtDate } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import type { Project } from "@/lib/eproyek/types";
import { confirmDelete, DataTable, Money, SearchBox, useGo, useTitle, type Col } from "./ui";

export function ProjectRunningPage() {
  useTitle("Data Project Berjalan | eProyek");
  return <ProjectTable mode="running" />;
}
export function ProjectSuccessPage() {
  useTitle("Data Project Selesai | eProyek");
  return <ProjectTable mode="done" />;
}

function ProjectTable({ mode }: { mode: "running" | "done" }) {
  const go = useGo();
  const data = useEproyek();
  const del = useEproyek((s) => s.deleteProject);
  const toast = useUi((s) => s.toast);
  const [q, setQ] = useState("");
  const rows = (mode === "running" ? runningProjects(data) : doneProjects(data)).filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase()),
  );
  const base: Col<Project>[] = [
    { key: "no", header: "NO", render: (_r, i) => i + 1 },
    { key: "name", header: "NAMA PROJECT", sort: (r) => r.name, render: (r) => r.name },
    { key: "budget", header: "BUDGET", align: "right", sort: (r) => r.budget, render: (r) => <Money value={r.budget} /> },
    { key: "start", header: "TANGGAL MULAI", sort: (r) => r.startDate, render: (r) => fmtDate(r.startDate) },
  ];
  const cols: Col<Project>[] =
    mode === "running"
      ? [
          ...base,
          { key: "end", header: "TANGGAL SELESAI", sort: (r) => r.estDate, render: (r) => fmtDate(r.estDate) },
          { key: "act", header: "ACTIONS", align: "right", render: (r) => <Acts row={r} go={go} del={del} toast={toast} /> },
        ]
      : [
          ...base,
          { key: "est", header: "TANGGAL PERKIRAAN", sort: (r) => r.estDate, render: (r) => fmtDate(r.estDate) },
          { key: "done", header: "TANGGAL SELESAI", sort: (r) => r.doneDate || "", render: (r) => fmtDate(r.doneDate) },
          {
            key: "diff",
            header: "SELISIH",
            sort: (r) => (r.doneDate ? dayDiff(r.estDate, r.doneDate) : 0),
            render: (r) => (r.doneDate ? `${dayDiff(r.estDate, r.doneDate)} hari` : "-"),
          },
          { key: "act", header: "ACTIONS", align: "right", render: (r) => <Acts row={r} go={go} del={del} toast={toast} /> },
        ];
  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">{mode === "running" ? "Data Project Berjalan" : "Data Project Selesai"}</h1>
          <p className="page-sub">
            {mode === "running"
              ? "Berikut adalah data project yang masih berjalan di eProyek."
              : "Berikut adalah data project yang sudah selesai di eProyek."}
          </p>
        </div>
      </div>
      <div className="table-card">
        <div className="table-tools">
          <SearchBox value={q} onChange={setQ} placeholder="Cari Project..." />
          <div className="tool-row">
            <button className="btn btn-cyan" type="button" onClick={() => useUi.getState().openProjectAdd()}>
              Tambah Project
            </button>
          </div>
        </div>
        <DataTable
          rows={rows}
          columns={cols}
          pageSizes={mode === "running" ? [25, 50, 100, 200] : [25, 50, 100, 200]}
          defaultPageSize={100}
          footer="id"
          empty={mode === "done" ? "Nothing found." : "No data available in table"}
          resetKey={q}
        />
      </div>
    </div>
  );
}

function Acts({
  row,
  go,
  del,
  toast,
}: {
  row: Project;
  go: (p: string) => void;
  del: (id: string) => void;
  toast: (t: string) => void;
}) {
  return (
    <div className="acts">
      <button className="icon-btn blue" type="button" aria-label="Detail" onClick={() => go(`/project-details&id=${row.id}`)}>
        <Eye size={14} />
      </button>
      <button className="icon-btn yellow" type="button" aria-label="Edit" onClick={() => useUi.getState().openProjectEdit(row.id)}>
        <Pencil size={14} />
      </button>
      <button
        className="icon-btn red"
        type="button"
        aria-label="Hapus"
        onClick={() => {
          void confirmDelete("Hapus project ini?").then((ok) => {
            if (!ok) return;
            del(row.id);
            toast("Project dihapus");
          });
        }}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
