"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewPlanPage() {
  const [form, setForm] = useState({ name: "", price: 0, builds: 0, storage: 0 });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const update = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: key === "name" ? e.target.value : Number(e.target.value) }));
  const handleSave = async () => {
    setLoading(true);
    await fetch("/api/admin/plans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    router.push("/admin/plans");
  };
  const fields = [{ key: "name", label: "Plan Name", type: "text" }, { key: "price", label: "Price (USD/mo)", type: "number" }, { key: "builds", label: "Builds / Month", type: "number" }, { key: "storage", label: "Storage (MB)", type: "number" }];
  return (
    <div className="max-w-md space-y-6">
      <div className="flex items-center gap-3"><Link href="/admin/plans" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><h1 className="text-2xl font-bold text-white">New Plan</h1></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        {fields.map(({ key, label, type }) => (
          <div key={key}><label className="text-xs text-gray-500 mb-1 block">{label}</label><input type={type} value={(form as any)[key]} onChange={update(key)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" /></div>
        ))}
        <button onClick={handleSave} disabled={loading || !form.name} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">{loading ? "Creating..." : "Create Plan"}</button>
      </div>
    </div>
  );
}
