export type Role = "admin" | "staff";
export type EmpCategory = "Tetap" | "Kontrak" | "Freelance" | "Magang" | "Harian";
export type EmpType = "Harian" | "Bulanan" | "Borongan";
export type ThemeMode = "light" | "dark" | "system";

export interface AppUser {
  id: string;
  username: string;
  phone: string;
  role: Role;
  password: string;
  deletedAt: string | null;
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  startDate: string;
  estDate: string;
  doneDate: string | null;
  status: "running" | "done";
  picUserId: string;
  deletedAt: string | null;
}

export interface Member {
  id: string;
  name: string;
  whatsapp: string;
  address: string;
  note: string;
  projectId: string | null;
  deletedAt: string | null;
}

export interface Assignment {
  id: string;
  projectId: string;
  memberId: string;
  category: EmpCategory;
  baseSalary: number;
  workDays: number;
  hoursPerDay: number;
  empType: EmpType;
  nominal: number;
  note: string;
  tolerance: number;
  extraTolerance: number;
  order: number;
  pendingVerify: boolean;
  deletedAt: string | null;
}

export interface Shop {
  id: string;
  name: string;
  address: string;
  contact: string;
  phone: string;
  deletedAt: string | null;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface Goods {
  id: string;
  shopId: string;
  name: string;
  uom: string;
  buyPrice: number;
  history: PricePoint[];
  pendingVerify: boolean;
  deletedAt: string | null;
}

export interface Wallet {
  id: number;
  name: string;
  picUserId: string;
  order: number;
  deletedAt: string | null;
}

export interface WalletTx {
  id: string;
  walletId: number;
  kind: "in" | "out";
  income: number;
  capital: number;
  expense: number;
  paid: boolean;
  note: string;
  date: string;
  deletedAt: string | null;
}

export interface Purchase {
  id: string;
  projectId: string;
  date: string;
  shopId: string;
  goodsId: string;
  basePrice: number;
  price: number;
  qty: number;
  note: string;
  operator: string;
  deletedAt: string | null;
}

export interface Payroll {
  id: string;
  projectId: string;
  date: string;
  assignmentId: string;
  amount: number;
  kind: "Gaji" | "Hutang";
  method: "Cash" | "Transfer";
  note: string;
  operator: string;
  pendingVerify: boolean;
  deletedAt: string | null;
}

export interface OtherCost {
  id: string;
  projectId: string;
  date: string;
  name: string;
  cost: number;
  qty: number;
  note: string;
  operator: string;
  deletedAt: string | null;
}

export interface Nota {
  id: string;
  projectId: string;
  image: string;
  note: string;
  date: string;
  pendingVerify: boolean;
  deletedAt: string | null;
}

export interface Photo {
  id: string;
  image: string;
  note: string;
}

export interface InventoryRow {
  id: string;
  projectId: string;
  date: string;
  name: string;
  qty: string;
  condition: string;
  note: string;
  photos: Photo[];
  deletedAt: string | null;
}

export interface Attendance {
  id: string;
  projectId: string;
  assignmentId: string;
  date: string;
  status: string;
  nominal: number;
  totalGaji: number;
  totalHutang: number;
  presence: string;
  pendingVerify: boolean;
  deletedAt: string | null;
}

export interface Overtime {
  id: string;
  projectId: string;
  date: string;
  name: string;
  qty: number;
  price: number;
  note: string;
  operator: string;
  deletedAt: string | null;
}

export interface DriveFile {
  id: string;
  projectId: string;
  kind: "absensi" | "item";
  name: string;
  status: "uploaded" | "failed";
  syncedAt: string;
  size: string;
}

export interface DriveHistory {
  id: string;
  time: string;
  type: string;
  file: string;
  feature: string;
  status: string;
  user: string;
}

export interface DriveState {
  connected: boolean;
  enabled: boolean;
  authMode: string;
  connectedAt: string;
  connectedBy: string;
  rootName: string;
  rootId: string;
}

export interface WaEvents {
  driveOk: boolean;
  driveFail: boolean;
  absensi: boolean;
  wallet: boolean;
  gaji: boolean;
}

export interface WaState {
  connected: boolean;
  phone: string;
  active: boolean;
  events: WaEvents;
}

export interface WaRecipient {
  id: string;
  name: string;
  phone: string;
}

export interface WaLog {
  id: string;
  time: string;
  event: string;
  status: string;
  attempt: number;
  response: string;
}

export interface ChatMsg {
  id: string;
  role: "user" | "ai";
  text: string;
  time: string;
}

export interface Tombstone {
  id: string;
  entity: string;
  label: string;
  deletedAt: string;
  detail: string;
}

export interface Prefs {
  theme: ThemeMode;
  gray: boolean;
  sidebarCollapsed: boolean;
}

export interface Data {
  users: AppUser[];
  projects: Project[];
  members: Member[];
  assignments: Assignment[];
  shops: Shop[];
  goods: Goods[];
  wallets: Wallet[];
  walletTxs: WalletTx[];
  purchases: Purchase[];
  payrolls: Payroll[];
  otherCosts: OtherCost[];
  notas: Nota[];
  inventories: InventoryRow[];
  attendances: Attendance[];
  overtimes: Overtime[];
  driveFiles: DriveFile[];
  driveHistory: DriveHistory[];
  drive: DriveState;
  wa: WaState;
  waRecipients: WaRecipient[];
  waLogs: WaLog[];
  chats: ChatMsg[];
  tombstones: Tombstone[];
  prefs: Prefs;
  sessionUserId: string | null;
}
