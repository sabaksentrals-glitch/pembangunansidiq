import type {
  Assignment,
  Attendance,
  Data,
  Goods,
  OtherCost,
  Overtime,
  Payroll,
  Purchase,
  WalletTx,
} from "./types";

export function alive<T extends { deletedAt: string | null }>(rows: T[]): T[] {
  return rows.filter((r) => !r.deletedAt);
}

export function userById(d: Data, id: string | null | undefined) {
  return d.users.find((u) => u.id === id);
}
export function memberById(d: Data, id: string) {
  return d.members.find((m) => m.id === id);
}
export function projectById(d: Data, id: string) {
  return d.projects.find((p) => p.id === id);
}
export function shopById(d: Data, id: string) {
  return d.shops.find((s) => s.id === id);
}
export function goodsById(d: Data, id: string) {
  return d.goods.find((g) => g.id === id);
}
export function assignmentById(d: Data, id: string) {
  return d.assignments.find((a) => a.id === id);
}

export function userName(d: Data, id: string | null | undefined) {
  return userById(d, id)?.username ?? "-";
}
export function memberName(d: Data, id: string) {
  return memberById(d, id)?.name ?? "-";
}
export function projectName(d: Data, id: string) {
  return projectById(d, id)?.name ?? "-";
}
export function shopName(d: Data, id: string) {
  return shopById(d, id)?.name ?? "-";
}

export function purchaseTotal(p: Purchase) {
  return p.price * p.qty;
}
export function purchaseDiff(p: Purchase) {
  return (p.price - p.basePrice) * p.qty;
}
export function otherTotal(c: OtherCost) {
  return c.cost * c.qty;
}
export function otTotal(o: Overtime) {
  return o.price * o.qty;
}

export function projectPurchases(d: Data, projectId: string) {
  return alive(d.purchases).filter((p) => p.projectId === projectId);
}
export function projectPayroll(d: Data, projectId: string) {
  return alive(d.payrolls).filter((p) => p.projectId === projectId);
}
export function projectCosts(d: Data, projectId: string) {
  return alive(d.otherCosts).filter((p) => p.projectId === projectId);
}
export function projectAttendance(d: Data, projectId: string) {
  return alive(d.attendances).filter((p) => p.projectId === projectId);
}
export function projectOvertime(d: Data, projectId: string) {
  return alive(d.overtimes).filter((p) => p.projectId === projectId);
}
export function projectAssignments(d: Data, projectId: string) {
  return alive(d.assignments)
    .filter((a) => a.projectId === projectId)
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}

export interface Spend {
  barang: number;
  pengeluaran: number;
  absensi: number;
  biaya: number;
  overtime: number;
  total: number;
}

export function spendOf(d: Data, projectId: string): Spend {
  const barang = projectPurchases(d, projectId).reduce((s, p) => s + purchaseTotal(p), 0);
  const pengeluaran = projectPayroll(d, projectId)
    .filter((p) => p.kind === "Gaji")
    .reduce((s, p) => s + p.amount, 0);
  const absensi = projectAttendance(d, projectId).reduce((s, p) => s + p.totalGaji, 0);
  const biaya = projectCosts(d, projectId).reduce((s, p) => s + otherTotal(p), 0);
  const overtime = projectOvertime(d, projectId).reduce((s, p) => s + otTotal(p), 0);
  return { barang, pengeluaran, absensi, biaya, overtime, total: barang + pengeluaran + absensi + biaya + overtime };
}

export function projectSaldo(d: Data, projectId: string) {
  const p = projectById(d, projectId);
  if (!p) return 0;
  return p.budget - spendOf(d, projectId).total;
}

export function gajiSummary(rows: Payroll[]) {
  const gaji = rows.filter((r) => r.kind === "Gaji").reduce((s, r) => s + r.amount, 0);
  const hutang = rows.filter((r) => r.kind === "Hutang").reduce((s, r) => s + r.amount, 0);
  return { gaji, hutang, selisih: gaji - hutang };
}

export function walletAlive(d: Data) {
  return alive(d.wallets).sort((a, b) => a.order - b.order || a.id - b.id);
}

export function walletTx(d: Data, walletId: number) {
  return alive(d.walletTxs).filter((t) => t.walletId === walletId);
}

export function txIncome(t: WalletTx) {
  return t.kind === "in" ? t.income : 0;
}
export function txExpense(t: WalletTx) {
  return t.kind === "out" ? t.expense : 0;
}

export function sumTx(rows: WalletTx[]) {
  const pemasukan = rows.reduce((s, t) => s + txIncome(t), 0);
  const pengeluaran = rows.reduce((s, t) => s + txExpense(t), 0);
  return { pemasukan, pengeluaran, keuntungan: pemasukan - pengeluaran };
}

export interface DayGroup {
  date: string;
  income: number;
  expense: number;
  rows: WalletTx[];
}

export function groupDays(rows: WalletTx[], order: "desc" | "asc"): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const t of rows) {
    const g = map.get(t.date) ?? { date: t.date, income: 0, expense: 0, rows: [] };
    g.income += txIncome(t);
    g.expense += txExpense(t);
    g.rows.push(t);
    map.set(t.date, g);
  }
  return [...map.values()].sort((a, b) => (order === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
}

export function verifyCount(d: Data) {
  const a = alive(d.assignments).filter((x) => x.pendingVerify).length;
  const g = alive(d.goods).filter((x) => x.pendingVerify).length;
  const p = alive(d.payrolls).filter((x) => x.pendingVerify).length;
  const n = alive(d.notas).filter((x) => x.pendingVerify).length;
  const t = alive(d.attendances).filter((x) => x.pendingVerify).length;
  return { karyawan: a, barang: g, gaji: p, nota: n, absensi: t, total: a + g + p + n + t };
}

export function runningProjects(d: Data) {
  return alive(d.projects).filter((p) => p.status === "running");
}
export function doneProjects(d: Data) {
  return alive(d.projects).filter((p) => p.status === "done");
}

export function assignmentLabel(d: Data, a: Assignment) {
  const m = memberById(d, a.memberId);
  return m ? `${m.name} - ${m.address}` : a.id;
}

export function latestPrices(g: Goods, n = 3) {
  return [...g.history].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
}

export function sessionUser(d: Data) {
  return d.users.find((u) => u.id === d.sessionUserId && !u.deletedAt) ?? null;
}

export function roleLabel(role: "admin" | "staff") {
  return role === "admin" ? "Admin" : "Staff";
}
export function roleFormLabel(role: "admin" | "staff") {
  return role === "admin" ? "Administrator" : "Staff";
}

export type { Attendance, Payroll, Purchase };
