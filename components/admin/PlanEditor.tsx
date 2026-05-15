"use client";
import { useState } from "react";
interface PlanData { name: string; price: number; builds: number; storage: number; }
export default function PlanEditor({ planKey, initialData }: { planKey: string; initialData: PlanData }) {
  const [data, setData] = useState(initialData); const [loading, setLoading] = useState(false); const [saved, setSaved] = useState(false);
  const update = (key: keyof PlanData) => (e: React.ChangeEvent<HTMLInputElement>) => setData((d) => ({ ...d, [key]: key === "name" ? e.target.value : Number(e.target.value) }));
  const handleSave = async () => {
    setLoading(true);
    await fetch(`/api/admin/plans/${planKey}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    setSaved(true); setLoading(false); setTimeout(() => setSaved(false), 2000);
  };
  const fields: { key: keyof PlanData; label: string; type: string }[] = [{ key: "name", label: "Plan Name", type: "text" }, { key: "price", label: "Price (USD/mo)", type: "number" }, { key: "builds", label: "Builds / Month", type: "number" }, { key: "storage", label: "Storage (MB)", type: "number" }];
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
      <p className="text-sm font-semibold text-white capitalize">{planKey} Plan</p>
      {fields.map(({ key, label, type }) => (
        <div key={key}><label className="text-xs text-gray-500 mb-1 block">{label}</label><input type={type} value={data[key]} onChange={update(key)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500" /></div>
      ))}
      {saved && <p className="text-xs text-green-400">✅ Saved</p>}
      <button onClick={handleSave} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">{loading ? "Saving..." : "Save Changes"}</button>
    </div>
  );
}
