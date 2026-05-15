import { create } from "zustand";
interface Toast { id: string; message: string; type: "success" | "error" | "info"; }
interface UIStore { toasts: Toast[]; sidebarOpen: boolean; addToast: (message: string, type?: Toast["type"]) => void; removeToast: (id: string) => void; toggleSidebar: () => void; }
export const useUIStore = create<UIStore>((set) => ({
  toasts: [], sidebarOpen: true,
  addToast: (message, type = "info") => set((state) => ({ toasts: [...state.toasts, { id: Date.now().toString(), message, type }] })),
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
