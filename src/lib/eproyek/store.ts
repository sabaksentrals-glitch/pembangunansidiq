import { create } from "zustand";
import { persist } from "zustand/middleware";
import { sessionUser } from "./calc";
import { todayISO, uid } from "./format";
import { createSeed, WALLET_SEED } from "./seed";
import type {
  Assignment,
  Data,
  DriveHistory,
  EmpCategory,
  EmpType,
  Goods,
  InventoryRow,
  Member,
  OtherCost,
  Payroll,
  Prefs,
  Project,
  Purchase,
  Shop,
  Tombstone,
  WaEvents,
  WaState,
  WalletTx,
} from "./types";

const seed = createSeed();
const walletNames = new Map(WALLET_SEED.map((w) => [w.id, w.name]));

function withCanonicalWallets<T extends { wallets?: { id: number; name: string }[] }>(state: T): T {
  if (!state.wallets) return state;
  return {
    ...state,
    wallets: state.wallets.map((w) => {
      const name = walletNames.get(w.id);
      return name && name !== w.name ? { ...w, name } : w;
    }),
  };
}

function nowIso() {
  return new Date().toISOString();
}

function bury<T extends { id: string; deletedAt: string | null }>(
  rows: T[],
  rowId: string,
  tombstones: Tombstone[],
  meta: (row: T) => { entity: string; label: string; detail: string },
) {
  const row = rows.find((r) => r.id === rowId && !r.deletedAt);
  if (!row) return { rows, tombstones };
  const deletedAt = nowIso();
  const info = meta(row);
  return {
    rows: rows.map((r) => (r.id === rowId ? { ...r, deletedAt } : r)),
    tombstones: [{ id: uid("del"), ...info, deletedAt }, ...tombstones],
  };
}

export interface ProjectInput {
  id?: string;
  name: string;
  budget: number;
  startDate: string;
  estDate: string;
  picUserId: string;
}

export interface AssignmentInput {
  id?: string;
  projectId: string;
  memberId?: string;
  category: EmpCategory;
  baseSalary: number;
  workDays: number;
  hoursPerDay: number;
  empType: EmpType;
  nominal: number;
  note: string;
}

interface Store extends Data {
  hydrated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  patchPrefs: (p: Partial<Prefs>) => void;
  saveProject: (input: ProjectInput) => void;
  deleteProject: (id: string) => void;
  endProject: (id: string) => void;
  saveAssignment: (input: AssignmentInput) => void;
  deleteAssignment: (id: string) => void;
  reorderAssignments: (projectId: string, ids: string[]) => void;
  syncAssignment: (id: string) => void;
  savePurchase: (row: Omit<Purchase, "deletedAt" | "id"> & { id?: string }) => void;
  deletePurchase: (id: string) => void;
  savePayroll: (row: Omit<Payroll, "deletedAt" | "id" | "pendingVerify"> & { id?: string }) => void;
  deletePayroll: (id: string) => void;
  saveCost: (row: Omit<OtherCost, "deletedAt" | "id"> & { id?: string }) => void;
  deleteCost: (id: string) => void;
  saveNota: (row: { id?: string; projectId: string; image: string; note: string; date: string }) => void;
  deleteNota: (id: string) => void;
  saveInventory: (row: Omit<InventoryRow, "deletedAt" | "photos" | "id"> & { id?: string }) => void;
  deleteInventory: (id: string) => void;
  addInventoryPhoto: (id: string, image: string, note: string) => void;
  saveGoods: (row: Omit<Goods, "deletedAt" | "history" | "pendingVerify" | "id"> & { id?: string; priceDate?: string }) => void;
  updateGoodsPrice: (id: string, price: number, date: string) => void;
  deleteGoods: (id: string) => void;
  saveShop: (row: Omit<Shop, "deletedAt" | "id"> & { id?: string }) => void;
  deleteShop: (id: string) => void;
  saveMember: (row: Omit<Member, "deletedAt" | "id" | "projectId"> & { id?: string }) => void;
  deleteMember: (id: string) => void;
  saveUser: (row: { id?: string; username: string; phone: string; role: "admin" | "staff"; password: string }) => void;
  deleteUser: (id: string) => void;
  saveWallet: (row: { id?: number; name: string; picUserId: string }) => void;
  deleteWallet: (id: number) => void;
  reorderWallets: (ids: number[]) => void;
  saveWalletTx: (row: Omit<WalletTx, "deletedAt" | "id"> & { id?: string }) => string;
  deleteWalletTx: (id: string) => void;
  connectDrive: () => void;
  disconnectDrive: () => void;
  saveDriveRoot: (rootName: string, rootId: string) => void;
  pushDrive: (entry: Omit<DriveHistory, "id" | "time" | "user" | "status"> & { status?: string }) => void;
  removeDriveFile: (id: string) => void;
  saveWa: (wa: WaState) => void;
  connectWa: (phone: string) => void;
  addRecipient: (name: string, phone: string) => void;
  removeRecipient: (id: string) => void;
  sendWaTest: (message: string) => void;
  pushChat: (text: string, reply: string) => void;
  clearChat: () => void;
}

function withWa(data: Data, key: keyof WaEvents, event: string, response: string): Pick<Data, "waLogs"> {
  if (!data.wa.active || !data.wa.events[key]) return { waLogs: data.waLogs };
  const ok = data.wa.connected && data.waRecipients.length > 0;
  return {
    waLogs: [
      {
        id: uid("wa"),
        time: nowIso(),
        event,
        status: ok ? "Terkirim" : "Gagal",
        attempt: 1,
        response: ok ? response : data.wa.connected ? "Tidak ada penerima" : "Account belum tersambung",
      },
      ...data.waLogs,
    ].slice(0, 100),
  };
}

const dataKeys = Object.keys(seed) as (keyof Data)[];

export const useEproyek = create<Store>()(
  persist(
    (set, get) => ({
      ...seed,
      hydrated: false,
      login: (username, password) => {
        const u = get().users.find(
          (x) => !x.deletedAt && x.username.toLowerCase() === username.trim().toLowerCase() && x.password === password,
        );
        if (!u) return false;
        set({ sessionUserId: u.id });
        return true;
      },
      logout: () => set({ sessionUserId: null }),
      patchPrefs: (p) => set({ prefs: { ...get().prefs, ...p } }),
      saveProject: (input) =>
        set((s) => {
          if (input.id) {
            return {
              projects: s.projects.map((p) =>
                p.id === input.id
                  ? { ...p, name: input.name, budget: input.budget, startDate: input.startDate, estDate: input.estDate, picUserId: input.picUserId }
                  : p,
              ),
            };
          }
          const row: Project = {
            id: uid("p"),
            name: input.name,
            budget: input.budget,
            startDate: input.startDate,
            estDate: input.estDate,
            doneDate: null,
            status: "running",
            picUserId: input.picUserId,
            deletedAt: null,
          };
          return { projects: [row, ...s.projects] };
        }),
      deleteProject: (pid) =>
        set((s) => {
          const next = bury(s.projects, pid, s.tombstones, (p) => ({ entity: "Project", label: p.name, detail: `Budget ${p.budget}` }));
          return { projects: next.rows, tombstones: next.tombstones };
        }),
      endProject: (pid) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === pid ? { ...p, status: "done", doneDate: todayISO() } : p)),
        })),
      saveAssignment: (input) =>
        set((s) => {
          if (input.id) {
            return {
              assignments: s.assignments.map((a) =>
                a.id === input.id
                  ? {
                      ...a,
                      category: input.category,
                      baseSalary: input.baseSalary,
                      workDays: input.workDays,
                      hoursPerDay: input.hoursPerDay,
                      empType: input.empType,
                      nominal: input.nominal,
                      note: input.note,
                    }
                  : a,
              ),
            };
          }
          const order = s.assignments.filter((a) => a.projectId === input.projectId && !a.deletedAt).length;
          const row: Assignment = {
            id: uid("a"),
            projectId: input.projectId,
            memberId: input.memberId || "",
            category: input.category,
            baseSalary: input.baseSalary,
            workDays: input.workDays,
            hoursPerDay: input.hoursPerDay,
            empType: input.empType,
            nominal: input.nominal,
            note: input.note,
            tolerance: 0,
            extraTolerance: 0,
            order,
            pendingVerify: true,
            deletedAt: null,
          };
          return { assignments: [...s.assignments, row] };
        }),
      deleteAssignment: (aid) =>
        set((s) => {
          const next = bury(s.assignments, aid, s.tombstones, (a) => ({
            entity: "Karyawan Project",
            label: a.memberId,
            detail: a.empType,
          }));
          return { assignments: next.rows, tombstones: next.tombstones };
        }),
      reorderAssignments: (projectId, ids) =>
        set((s) => ({
          assignments: s.assignments.map((a) => {
            if (a.projectId !== projectId) return a;
            const i = ids.indexOf(a.id);
            return i >= 0 ? { ...a, order: i } : a;
          }),
        })),
      syncAssignment: (aid) =>
        set((s) => ({
          assignments: s.assignments.map((a) => (a.id === aid ? { ...a, note: a.note || "Diselaraskan dengan data anggota" } : a)),
        })),
      savePurchase: (row) =>
        set((s) => {
          if (row.id) {
            return { purchases: s.purchases.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, deletedAt: p.deletedAt } : p)) };
          }
          return { purchases: [{ ...row, id: uid("b"), deletedAt: null }, ...s.purchases] };
        }),
      deletePurchase: (pid) =>
        set((s) => {
          const next = bury(s.purchases, pid, s.tombstones, (p) => ({ entity: "Pembelian", label: p.note || p.goodsId, detail: p.operator }));
          return { purchases: next.rows, tombstones: next.tombstones };
        }),
      savePayroll: (row) =>
        set((s) => {
          const wa = withWa(s, "gaji", "Gaji diperbarui", `${row.kind} ${row.amount}`);
          if (row.id) {
            return {
              payrolls: s.payrolls.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, pendingVerify: p.pendingVerify, deletedAt: p.deletedAt } : p)),
              ...wa,
            };
          }
          return { payrolls: [{ ...row, id: uid("gj"), pendingVerify: true, deletedAt: null }, ...s.payrolls], ...wa };
        }),
      deletePayroll: (pid) =>
        set((s) => {
          const next = bury(s.payrolls, pid, s.tombstones, (p) => ({ entity: "Gaji", label: p.kind, detail: String(p.amount) }));
          return { payrolls: next.rows, tombstones: next.tombstones };
        }),
      saveCost: (row) =>
        set((s) => {
          if (row.id) return { otherCosts: s.otherCosts.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, deletedAt: p.deletedAt } : p)) };
          return { otherCosts: [{ ...row, id: uid("bl"), deletedAt: null }, ...s.otherCosts] };
        }),
      deleteCost: (pid) =>
        set((s) => {
          const next = bury(s.otherCosts, pid, s.tombstones, (p) => ({ entity: "Biaya Lain", label: p.name, detail: String(p.cost * p.qty) }));
          return { otherCosts: next.rows, tombstones: next.tombstones };
        }),
      saveNota: (row) =>
        set((s) => ({
          notas: [{ id: uid("nt"), projectId: row.projectId, image: row.image, note: row.note, date: row.date, pendingVerify: true, deletedAt: null }, ...s.notas],
        })),
      deleteNota: (nid) =>
        set((s) => {
          const next = bury(s.notas, nid, s.tombstones, (n) => ({ entity: "Nota", label: n.note || "Nota", detail: n.date }));
          return { notas: next.rows, tombstones: next.tombstones };
        }),
      saveInventory: (row) =>
        set((s) => {
          if (row.id) {
            return {
              inventories: s.inventories.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, photos: p.photos, deletedAt: p.deletedAt } : p)),
            };
          }
          return { inventories: [{ ...row, id: uid("iv"), photos: [], deletedAt: null }, ...s.inventories] };
        }),
      deleteInventory: (iid) =>
        set((s) => {
          const next = bury(s.inventories, iid, s.tombstones, (p) => ({ entity: "Inventaris", label: p.name, detail: p.condition }));
          return { inventories: next.rows, tombstones: next.tombstones };
        }),
      addInventoryPhoto: (iid, image, note) =>
        set((s) => ({
          inventories: s.inventories.map((p) => (p.id === iid ? { ...p, photos: [...p.photos, { id: uid("ph"), image, note }] } : p)),
        })),
      saveGoods: (row) =>
        set((s) => {
          if (row.id) {
            return {
              goods: s.goods.map((g) => {
                if (g.id !== row.id) return g;
                const priceChanged = g.buyPrice !== row.buyPrice;
                const history = priceChanged ? [...g.history, { date: row.priceDate || todayISO(), price: row.buyPrice }] : g.history;
                return { ...g, shopId: row.shopId, name: row.name, uom: row.uom, buyPrice: row.buyPrice, history };
              }),
            };
          }
          const g: Goods = {
            id: uid("g"),
            shopId: row.shopId,
            name: row.name,
            uom: row.uom,
            buyPrice: row.buyPrice,
            history: [{ date: row.priceDate || todayISO(), price: row.buyPrice }],
            pendingVerify: true,
            deletedAt: null,
          };
          return { goods: [g, ...s.goods] };
        }),
      updateGoodsPrice: (gid, price, date) =>
        set((s) => ({
          goods: s.goods.map((g) => (g.id === gid ? { ...g, buyPrice: price, history: [...g.history, { date, price }] } : g)),
        })),
      deleteGoods: (gid) =>
        set((s) => {
          const next = bury(s.goods, gid, s.tombstones, (g) => ({ entity: "Barang", label: g.name, detail: g.uom }));
          return { goods: next.rows, tombstones: next.tombstones };
        }),
      saveShop: (row) =>
        set((s) => {
          if (row.id) return { shops: s.shops.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, deletedAt: p.deletedAt } : p)) };
          return { shops: [{ ...row, id: uid("s"), deletedAt: null }, ...s.shops] };
        }),
      deleteShop: (sid) =>
        set((s) => {
          const next = bury(s.shops, sid, s.tombstones, (p) => ({ entity: "Toko", label: p.name, detail: p.phone }));
          return { shops: next.rows, tombstones: next.tombstones };
        }),
      saveMember: (row) =>
        set((s) => {
          if (row.id) {
            return {
              members: s.members.map((p) => (p.id === row.id ? { ...p, ...row, id: p.id, projectId: p.projectId, deletedAt: p.deletedAt } : p)),
            };
          }
          return { members: [{ ...row, id: uid("m"), projectId: null, deletedAt: null }, ...s.members] };
        }),
      deleteMember: (mid) =>
        set((s) => {
          const next = bury(s.members, mid, s.tombstones, (p) => ({ entity: "Anggota", label: p.name, detail: p.whatsapp }));
          return { members: next.rows, tombstones: next.tombstones };
        }),
      saveUser: (row) =>
        set((s) => {
          if (row.id) {
            return {
              users: s.users.map((u) =>
                u.id === row.id
                  ? { ...u, username: row.username, phone: row.phone, role: row.role, password: row.password || u.password }
                  : u,
              ),
            };
          }
          return {
            users: [...s.users, { id: uid("u"), username: row.username, phone: row.phone, role: row.role, password: row.password, deletedAt: null }],
          };
        }),
      deleteUser: (uid_) =>
        set((s) => {
          if (uid_ === s.sessionUserId) return s;
          const next = bury(s.users, uid_, s.tombstones, (p) => ({ entity: "User", label: p.username, detail: p.role }));
          return { users: next.rows, tombstones: next.tombstones };
        }),
      saveWallet: (row) =>
        set((s) => {
          if (row.id) return { wallets: s.wallets.map((w) => (w.id === row.id ? { ...w, name: row.name, picUserId: row.picUserId } : w)) };
          const nextId = s.wallets.reduce((m, w) => Math.max(m, w.id), 0) + 1;
          const order = s.wallets.filter((w) => !w.deletedAt).length;
          return { wallets: [...s.wallets, { id: nextId, name: row.name, picUserId: row.picUserId, order, deletedAt: null }] };
        }),
      deleteWallet: (wid) =>
        set((s) => {
          const row = s.wallets.find((w) => w.id === wid && !w.deletedAt);
          if (!row) return s;
          const deletedAt = nowIso();
          return {
            wallets: s.wallets.map((w) => (w.id === wid ? { ...w, deletedAt } : w)),
            tombstones: [{ id: uid("del"), entity: "Dompet", label: row.name, detail: `id ${row.id}`, deletedAt }, ...s.tombstones],
          };
        }),
      reorderWallets: (ids) =>
        set((s) => ({
          wallets: s.wallets.map((w) => {
            const i = ids.indexOf(w.id);
            return i >= 0 ? { ...w, order: i } : w;
          }),
        })),
      saveWalletTx: (row) => {
        const id = row.id || uid("tx");
        set((s) => {
          const wa = withWa(s, "wallet", "Transaksi wallet baru", row.kind === "in" ? `Pemasukan ${row.income}` : `Pengeluaran ${row.expense}`);
          if (row.id) {
            return { walletTxs: s.walletTxs.map((t) => (t.id === row.id ? { ...t, ...row, id: t.id, deletedAt: t.deletedAt } : t)), ...wa };
          }
          return { walletTxs: [{ ...row, id, deletedAt: null }, ...s.walletTxs], ...wa };
        });
        return id;
      },
      deleteWalletTx: (tid) =>
        set((s) => {
          const next = bury(s.walletTxs, tid, s.tombstones, (t) => ({
            entity: "Transaksi Dompet",
            label: t.note || t.kind,
            detail: t.date,
          }));
          return { walletTxs: next.rows, tombstones: next.tombstones };
        }),
      connectDrive: () =>
        set((s) => {
          const user = sessionUser(s);
          return {
            drive: {
              ...s.drive,
              connected: true,
              enabled: true,
              authMode: "oauth_user",
              connectedAt: nowIso(),
              connectedBy: user?.username ?? "-",
            },
          };
        }),
      disconnectDrive: () =>
        set((s) => ({
          drive: { ...s.drive, connected: false, enabled: false, authMode: "-", connectedAt: "", connectedBy: "" },
        })),
      saveDriveRoot: (rootName, rootId) => set((s) => ({ drive: { ...s.drive, rootName, rootId: rootId || s.drive.rootId || uid("fld") } })),
      pushDrive: (entry) =>
        set((s) => {
          const user = sessionUser(s);
          const status = entry.status ?? (s.drive.connected ? "Berhasil" : "Gagal");
          const history: DriveHistory = {
            id: uid("dh"),
            time: nowIso(),
            type: entry.type,
            file: entry.file,
            feature: entry.feature,
            status,
            user: user?.username ?? "-",
          };
          const wa = withWa(s, status === "Berhasil" ? "driveOk" : "driveFail", status === "Berhasil" ? "Drive export berhasil" : "Drive export gagal", entry.file);
          return { driveHistory: [history, ...s.driveHistory], ...wa };
        }),
      removeDriveFile: (fid) => set((s) => ({ driveFiles: s.driveFiles.filter((f) => f.id !== fid) })),
      saveWa: (wa) => set({ wa }),
      connectWa: (phone) => set((s) => ({ wa: { ...s.wa, phone, connected: true } })),
      addRecipient: (name, phone) => set((s) => ({ waRecipients: [...s.waRecipients, { id: uid("wr"), name, phone }] })),
      removeRecipient: (rid) => set((s) => ({ waRecipients: s.waRecipients.filter((r) => r.id !== rid) })),
      sendWaTest: (message) =>
        set((s) => {
          const ok = s.wa.connected && s.waRecipients.length > 0 && s.wa.active;
          return {
            waLogs: [
              {
                id: uid("wa"),
                time: nowIso(),
                event: "Test WhatsApp Notification",
                status: ok ? "Terkirim" : "Gagal",
                attempt: 1,
                response: ok ? message.slice(0, 180) : !s.wa.connected ? "Account belum tersambung" : !s.wa.active ? "Notifikasi nonaktif" : "Tidak ada penerima",
              },
              ...s.waLogs,
            ],
          };
        }),
      pushChat: (text, reply) =>
        set((s) => ({
          chats: [
            ...s.chats,
            { id: uid("cu"), role: "user", text, time: nowIso() },
            { id: uid("ca"), role: "ai", text: reply, time: nowIso() },
          ],
        })),
      clearChat: () => set({ chats: [] }),
    }),
    {
      name: "eproyek-v3",
      skipHydration: true,
      partialize: (s) => {
        const out: Partial<Data> = {};
        for (const k of dataKeys) out[k] = s[k] as never;
        return out as Store;
      },
    },
  ),
);

export function rehydrateEproyek() {
  if (typeof window !== "undefined" && !localStorage.getItem("eproyek-v3")) {
    const old = localStorage.getItem("eproyek-v2");
    if (old) {
      try {
        const parsed = JSON.parse(old) as { state?: { wallets?: { id: number; name: string }[] } };
        if (parsed.state) parsed.state = withCanonicalWallets(parsed.state);
        localStorage.setItem("eproyek-v3", JSON.stringify(parsed));
      } catch {
        /* simpanan lama diabaikan, seed baru yang dipakai */
      }
    }
  }
  return Promise.resolve(useEproyek.persist.rehydrate()).then(() => {
    const wallets = useEproyek.getState().wallets;
    const next = withCanonicalWallets({ wallets }).wallets;
    if (next && next.some((w, i) => w.name !== wallets[i]?.name)) useEproyek.setState({ wallets: next });
  });
}
