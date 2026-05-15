"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
const defaults = { build_success: true, build_failed: true, build_started: false, weekly_summary: true };
type Prefs = typeof defaults;
export default function NotificationPrefs({ initial }: { initial?: Partial<Prefs> }) {
  const [prefs, setPrefs] = useState<Prefs>({ ...defaults, ...initial }); const [saved, setSaved] = useState(false); const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const toggle = (key: keyof Prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));
  const handleSave = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("users").update({ notification_prefs: prefs }).eq("id", user!.id);
    setSaved(true); setLoading(false); setTimeout(() => setSaved(false), 2000);
  };
  const rows: { key: keyof Prefs; label: string; desc: string }[] = [
    { key: "build_success", label: "Build Succeeded", desc: "Get notified when a build completes successfully" },
    { key: "build_failed", label: "Build Failed", desc: "Get notified when a build fails" },
    { key: "build_started", label: "Build Started", desc: "Get notified when a build begins" },
    { key: "weekly_summary", label: "Weekly Summary", desc: "Weekly digest of your build activity" },
  ];
  return (
    <div className="space-y-4">
      {rows.map(({ key, label, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl">
          <div><p className="text-sm font-medium text-white">{label}</p><p className="text-xs text-gray-500">{desc}</p></div>
          <button onClick={() => toggle(key)} className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${prefs[key] ? "bg-indigo-600" : "bg-gray-700"}`}>
            <span className="inline-block w-5 h-5 bg-white rounded-full shadow mt-0.5 transition-transform" style={{ transform: prefs[key] ? "translateX(22px)" : "translateX(2px)" }} />
          </button>
        </div>
      ))}
      {saved && <p className="text-xs text-green-400">✅ Preferences saved</p>}
      <button onClick={handleSave} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">{loading ? "Saving..." : "Save Preferences"}</button>
    </div>
  );
}
