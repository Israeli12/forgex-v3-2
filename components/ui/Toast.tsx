"use client";
import { useUIStore } from "@/store/uiStore";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
export default function Toast() {
  const { toasts, removeToast } = useUIStore();
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div key={toast.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium ${toast.type === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : toast.type === "error" ? "bg-red-500/10 border-red-500/20 text-red-400" : "bg-blue-500/10 border-blue-500/20 text-blue-400"}`}>
          {toast.type === "success" ? <CheckCircle className="w-4 h-4" /> : toast.type === "error" ? <XCircle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
          {toast.message}
          <button onClick={() => removeToast(toast.id)} className="ml-2 opacity-70 hover:opacity-100"><X className="w-3 h-3" /></button>
        </div>
      ))}
    </div>
  );
}
