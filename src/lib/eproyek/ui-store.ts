import { create } from "zustand";

interface ConfirmState {
  message: string;
  ok: string;
  resolve: (v: boolean) => void;
}

interface UiState {
  projectModal: null | { mode: "add" } | { mode: "edit"; id: string };
  walletAdd: boolean;
  walletSort: boolean;
  toasts: { id: string; text: string }[];
  confirm: ConfirmState | null;
  toast: (text: string) => void;
  ask: (message: string, ok?: string) => Promise<boolean>;
  closeConfirm: (v: boolean) => void;
  openProjectAdd: () => void;
  openProjectEdit: (id: string) => void;
  closeProject: () => void;
  setWalletAdd: (v: boolean) => void;
  setWalletSort: (v: boolean) => void;
}

let toastN = 0;

export const useUi = create<UiState>((set, get) => ({
  projectModal: null,
  walletAdd: false,
  walletSort: false,
  toasts: [],
  confirm: null,
  toast: (text) => {
    const id = `t${++toastN}`;
    set((s) => ({ toasts: [...s.toasts, { id, text }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 2800);
  },
  ask: (message, ok = "Hapus") =>
    new Promise((resolve) => {
      set({ confirm: { message, ok, resolve } });
    }),
  closeConfirm: (v) => {
    const c = get().confirm;
    c?.resolve(v);
    set({ confirm: null });
  },
  openProjectAdd: () => set({ projectModal: { mode: "add" } }),
  openProjectEdit: (id) => set({ projectModal: { mode: "edit", id } }),
  closeProject: () => set({ projectModal: null }),
  setWalletAdd: (v) => set({ walletAdd: v }),
  setWalletSort: (v) => set({ walletSort: v }),
}));
