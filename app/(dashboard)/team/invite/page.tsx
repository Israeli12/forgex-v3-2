"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function InviteMemberPage() {
  const [email, setEmail] = useState(""); const [role, setRole] = useState("member"); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false); const [error, setError] = useState("");

  const handleInvite = async () => {
    if (!email) return; setLoading(true); setError("");
    const res = await fetch("/api/teams/invite", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, role }) });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Failed to invite"); setLoading(false); } else { setDone(true); setEmail(""); setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="flex items-center gap-3"><Link href="/team" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-2xl font-bold text-white">Invite Member</h1><p className="text-gray-400 text-sm">Add a new team member by email</p></div></div>
      {done && <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-xl p-4">✅ Invite sent to {email}</div>}
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl p-4">{error}</div>}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div><label className="text-xs text-gray-500 mb-1 block">Email Address</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="teammate@example.com" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" /></div>
        <div><label className="text-xs text-gray-500 mb-2 block">Role</label>
          <div className="flex gap-2">{["member","admin"].map((r) => (<button key={r} onClick={() => setRole(r)} className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-all capitalize ${role === r ? "border-indigo-500 bg-indigo-600/10 text-white" : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"}`}>{r}</button>))}</div>
        </div>
        <button onClick={handleInvite} disabled={loading || !email} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"><UserPlus className="w-4 h-4" />{loading ? "Sending..." : "Send Invite"}</button>
      </div>
    </div>
  );
}
