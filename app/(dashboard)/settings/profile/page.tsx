"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function ProfileSettingsPage() {
  const [fullName, setFullName] = useState(""); const [loading, setLoading] = useState(false); const [saved, setSaved] = useState(false);
  const supabase = createClient();
  useEffect(() => {
    const load = async () => { const { data: { user } } = await supabase.auth.getUser(); setFullName(user?.user_metadata?.full_name || ""); };
    load();
  }, []);
  const handleSave = async () => {
    setLoading(true);
    await supabase.auth.updateUser({ data: { full_name: fullName } });
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("users").update({ full_name: fullName }).eq("id", user!.id);
    setSaved(true); setLoading(false);
  };
  return (
    <div className="max-w-xl space-y-6">
      <div className="flex items-center gap-3"><Link href="/settings" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><h1 className="text-2xl font-bold text-white">Profile</h1></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div><label className="text-sm text-gray-400 mb-1 block">Full Name</label><input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Your name" /></div>
        {saved && <p className="text-sm text-green-400">Profile updated ✅</p>}
        <button onClick={handleSave} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">{loading ? "Saving..." : "Save Changes"}</button>
      </div>
    </div>
  );
}
