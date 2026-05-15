"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState(""); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false); const [error, setError] = useState("");
  const supabase = createClient();
  const handleReset = async () => {
    setLoading(true); setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) { setError(error.message); setLoading(false); } else { setDone(true); }
  };
  if (done) return <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center"><div className="text-4xl mb-4">📬</div><h2 className="text-xl font-semibold text-white mb-2">Check your email</h2><p className="text-gray-400 text-sm">We sent a password reset link to <span className="text-white">{email}</span></p></div>;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
      <h2 className="text-xl font-semibold text-white mb-2">Reset password</h2>
      <p className="text-gray-400 text-sm mb-6">Enter your email and we'll send you a reset link</p>
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3 mb-4">{error}</div>}
      <div className="space-y-4">
        <div><label className="text-sm text-gray-400 mb-1 block">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="you@example.com" /></div>
        <button onClick={handleReset} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">{loading ? "Sending..." : "Send Reset Link"}</button>
      </div>
      <p className="text-center text-sm text-gray-500 mt-6"><Link href="/login" className="text-indigo-400 hover:text-indigo-300">← Back to login</Link></p>
    </div>
  );
}
