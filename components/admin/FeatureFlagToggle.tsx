"use client";
import { useState } from "react";
import { Flag } from "lucide-react";
interface FeatureFlag { id: string; key: string; enabled: boolean; description?: string; }
export default function FeatureFlagToggle({ flag, onToggle }: { flag: FeatureFlag; onToggle?: (id: string, enabled: boolean) => void }) {
  const [enabled, setEnabled] = useState(flag.enabled); const [loading, setLoading] = useState(false);
  const handleToggle = async () => {
    setLoading(true); const next = !enabled;
    await fetch(`/api/admin/flags/${flag.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ enabled: next }) });
    setEnabled(next); onToggle?.(flag.id, next); setLoading(false);
  };
  return (
    <div className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl">
      <div className="flex items-center gap-3"><Flag className="w-4 h-4 text-gray-400" /><div><p className="text-sm font-medium text-white font-mono">{flag.key}</p>{flag.description && <p className="text-xs text-gray-500">{flag.description}</p>}</div></div>
      <button onClick={handleToggle} disabled={loading} className={`relative inline-flex w-11 h-6 rounded-full transition-colors focus:outline-none ${enabled ? "bg-indigo-600" : "bg-gray-700"} ${loading ? "opacity-50" : ""}`}>
        <span className={`inline-block w-5 h-5 bg-white rounded-full shadow transform transition-transform mt-0.5 ${enabled ? "translate-x-5.5" : "translate-x-0.5"}`} style={{ transform: enabled ? "translateX(22px)" : "translateX(2px)" }} />
      </button>
    </div>
  );
}
