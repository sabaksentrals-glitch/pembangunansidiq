import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Search } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import { useUi } from "@/lib/eproyek/ui-store";

export function useGo() {
  const router = useRouter();
  return (path: string) => {
    void router.history.push(path);
  };
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

export function Logo({ word = true }: { word?: boolean; badge?: boolean }) {
  return (
    <span className={`logo${word ? "" : " logo-mark-only"}`}>
      <img className="logo-lockup logo-on-dark" src="/brand/eproyek-logo-on-dark.png" alt="eProyek" width={88} height={25} />
      <img className="logo-lockup logo-on-light" src="/brand/eproyek-logo-on-light.png" alt="" width={88} height={25} />
    </span>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
  wide,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!open) {
      setReady(false);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 280);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-back" onMouseDown={onClose}>
      <div className={`modal${wide ? " wide" : ""}`} role="dialog" aria-modal onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-h">
          <h3>{title}</h3>
          <button className="icon-plain" type="button" aria-label="Tutup" onClick={onClose}>
            ×
          </button>
        </div>
        {ready ? <div className="modal-b">{children}</div> : <div className="spin-wrap"><div className="spin" /><span>Loading...</span></div>}
      </div>
    </div>
  );
}

export function Field({ label, required, children }: { label: ReactNode; required?: boolean; children: ReactNode }) {
  return (
    <label className="field">
      <span>
        {label}
        {required ? <span className="req"> *</span> : null}
      </span>
      {children}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  icon,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  icon?: ReactNode;
}) {
  const input = (
    <input className="control" type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
  );
  if (!icon) return input;
  return (
    <div className="icon-field">
      <span className="lead">{icon}</span>
      <input className="control with-icon" type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function TextArea({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <textarea className="area" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />;
}

export function Select2({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", fn);
    return () => window.removeEventListener("mousedown", fn);
  }, []);
  const current = options.find((o) => o.value === value);
  const list = options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="select2" ref={ref}>
      <button type="button" className="select2-btn" onClick={() => setOpen((v) => !v)}>
        <span style={{ color: current ? "inherit" : "var(--muted)" }}>{current?.label || placeholder}</span>
        <ChevronDown size={16} />
      </button>
      {open ? (
        <div className="select2-pop">
          <input className="control" autoFocus placeholder="Cari..." value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="select2-list">
            {list.length === 0 ? <div className="empty">Tidak ada data</div> : null}
            {list.map((o) => (
              <button
                type="button"
                key={o.value}
                className={`select2-opt${o.value === value ? " on" : ""}`}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                  setQ("");
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function NativeSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select className="select" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export type Col<T> = {
  key: string;
  header: ReactNode;
  align?: "left" | "right" | "center";
  render: (row: T, index: number) => ReactNode;
  sort?: (row: T) => string | number;
};

export function DataTable<T>({
  rows,
  columns,
  pageSizes,
  defaultPageSize,
  footer,
  empty,
  resetKey,
  sizePlace = "footer",
  entriesLabel,
  topRight,
  plain = false,
  controlledSize,
  onControlledSize,
  showSize = true,
}: {
  rows: T[];
  columns: Col<T>[];
  pageSizes: number[];
  defaultPageSize: number;
  footer: "id" | "en";
  empty: string;
  resetKey?: string;
  sizePlace?: "footer" | "top";
  entriesLabel?: string;
  topRight?: ReactNode;
  plain?: boolean;
  controlledSize?: number;
  onControlledSize?: (n: number) => void;
  showSize?: boolean;
}) {
  const [inner, setInner] = useState(defaultPageSize);
  const size = plain ? Math.max(rows.length, 1) : (controlledSize ?? inner);
  const setSize = (n: number) => {
    onControlledSize?.(n);
    if (controlledSize == null) setInner(n);
  };
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  useEffect(() => {
    setPage(1);
  }, [resetKey, size]);
  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sort) return rows;
    const get = col.sort;
    return [...rows].sort((a, b) => {
      const av = get(a);
      const bv = get(b);
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir, columns]);
  const pages = Math.max(1, Math.ceil(sorted.length / size));
  const safe = Math.min(page, pages);
  const start = (safe - 1) * size;
  const slice = sorted.slice(start, start + size);
  const from = sorted.length === 0 ? 0 : start + 1;
  const to = Math.min(sorted.length, start + slice.length);
  const foot =
    footer === "id" ? `Data ${from} s/d ${to} dari ${sorted.length} Data` : `Showing ${from} to ${to} of ${sorted.length} entries`;
  const sizeSelect = (
    <select className="mini" value={size} aria-label="entries per page" onChange={(e) => setSize(Number(e.target.value))}>
      {pageSizes.map((n) => (
        <option key={n} value={n}>
          {n}
        </option>
      ))}
    </select>
  );
  return (
    <>
      {sizePlace === "top" && !plain ? (
        <div className="table-tools dt-top">
          {showSize ? (
            <label className="entries-label">
              {sizeSelect}
              {entriesLabel ? <span>{entriesLabel}</span> : null}
            </label>
          ) : (
            <span />
          )}
          {topRight}
        </div>
      ) : null}
      <div className="table-scroll">
        <table className="data">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={c.align || undefined}>
                  {c.sort ? (
                    <button
                      type="button"
                      className="sort-h"
                      onClick={() => {
                        if (sortKey === c.key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                        else {
                          setSortKey(c.key);
                          setSortDir("asc");
                        }
                      }}
                    >
                      {c.header}
                      <span>{sortKey === c.key ? (sortDir === "asc" ? "↑" : "↓") : "↕"}</span>
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="empty">
                  {empty}
                </td>
              </tr>
            ) : (
              slice.map((row, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c.key} className={c.align || undefined}>
                      {c.render(row, start + i)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {plain ? null : (
        <div className="table-foot">
          <span>{foot}</span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {showSize && sizePlace === "footer" ? sizeSelect : null}
            <div className="pager">
              <button type="button" disabled={safe <= 1} onClick={() => setPage(1)} aria-label="Pertama">
                <ChevronsLeft size={14} />
              </button>
              <button type="button" disabled={safe <= 1} onClick={() => setPage(safe - 1)} aria-label="Sebelumnya">
                <ChevronLeft size={14} />
              </button>
              <button type="button" className="on">
                {safe}
              </button>
              <button type="button" disabled={safe >= pages} onClick={() => setPage(safe + 1)} aria-label="Berikutnya">
                <ChevronRight size={14} />
              </button>
              <button type="button" disabled={safe >= pages} onClick={() => setPage(pages)} aria-label="Terakhir">
                <ChevronsRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="search">
      <Search size={15} />
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export function Money({ value }: { value: number }) {
  const neg = value < 0;
  const abs = Math.abs(Math.round(value)).toLocaleString("id-ID");
  return <span className={neg ? "neg" : undefined}>{neg ? `Rp -${abs}` : `Rp ${abs}`}</span>;
}

export function Toasts() {
  const toasts = useUi((s) => s.toasts);
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <div className="toast" key={t.id}>
          {t.text}
        </div>
      ))}
    </div>
  );
}

export function ConfirmDialog() {
  const confirm = useUi((s) => s.confirm);
  const close = useUi((s) => s.closeConfirm);
  if (!confirm) return null;
  return (
    <div className="modal-back" onMouseDown={() => close(false)}>
      <div className="modal" role="dialog" aria-modal onMouseDown={(e) => e.stopPropagation()} style={{ width: 420 }}>
        <div className="modal-h">
          <h3>Konfirmasi</h3>
        </div>
        <div className="modal-b">
          <p style={{ margin: 0 }}>{confirm.message}</p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button className="btn btn-ghost" type="button" onClick={() => close(false)}>
              Batal
            </button>
            <button className="btn btn-red" type="button" onClick={() => close(true)}>
              {confirm.ok}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function confirmDelete(message = "Hapus data ini?") {
  return useUi.getState().ask(message, "Hapus");
}
