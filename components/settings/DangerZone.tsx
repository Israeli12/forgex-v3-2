"use client";
import { useState } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function DangerZone() {
  const [confirm, setConfirm] = useState(""); const [loading, setLoading] = useState(false);
  const router = useRouter(); const supabase = createClient();
  const handleDelete = async () => {
    if (confirm !== "delete my account") return; setLoading(true);
    await fetch("/api/account", { method: "DELETE" });
    await supabase.auth.signOut(); router.push("/");
  };
  return (
    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-400" /><h3 className="font-semibold text-red-400">Danger Zone</h3></div>
      <p className="text-sm text-gray-400">Permanently delete your account and all associated data. This cannot be undone.</p>
      <div className="space-y-3">
        <div><label className="text-xs text-gray-500 mb-1 block">Type <code className="text-red-400">delete my account</code> to confirm</label><input value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="delete my account" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-red-500" /></div>
        <button onClick={handleDelete} disabled={confirm !== "delete my account" || loading} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <Trash2 className="w-4 h-4" />{loading ? "Deleting..." : "Delete My Account"}
        </button>
      </div>
    </div>
  );
}
