import { createClient } from "@/lib/supabase/server";
import { PLANS } from "@/lib/utils/constants";
import { CheckCircle, Zap } from "lucide-react";
import Link from "next/link";
export default async function BillingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("users").select("plan, builds_used, builds_limit, storage_used, storage_limit").eq("id", user!.id).single();
  const currentPlan = profile?.plan || "free";
  const buildsUsed = profile?.builds_used || 0; const buildsLimit = profile?.builds_limit || 10;
  const storageUsed = profile?.storage_used || 0; const storageLimit = profile?.storage_limit || 524288000;
  return (
    <div className="space-y-6 max-w-4xl">
      <div><h1 className="text-2xl font-bold text-white">Billing</h1><p className="text-gray-400 text-sm mt-1">Manage your plan and usage</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5"><p className="text-xs text-gray-500 mb-1">Builds This Month</p><div className="flex items-end gap-2 mb-2"><p className="text-3xl font-bold text-white">{buildsUsed}</p><p className="text-gray-500 text-sm mb-1">/ {buildsLimit}</p></div><div className="w-full bg-gray-800 rounded-full h-2"><div className="bg-indigo-500 h-2 rounded-full transition-all" style={{ width: `${Math.min((buildsUsed / buildsLimit) * 100, 100)}%` }} /></div></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5"><p className="text-xs text-gray-500 mb-1">Storage Used</p><div className="flex items-end gap-2 mb-2"><p className="text-3xl font-bold text-white">{(storageUsed / 1024 / 1024).toFixed(0)}</p><p className="text-gray-500 text-sm mb-1">/ {(storageLimit / 1024 / 1024).toFixed(0)} MB</p></div><div className="w-full bg-gray-800 rounded-full h-2"><div className="bg-purple-500 h-2 rounded-full transition-all" style={{ width: `${Math.min((storageUsed / storageLimit) * 100, 100)}%` }} /></div></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(PLANS).map(([key, plan]) => {
          const isCurrentPlan = currentPlan === key;
          return (
            <div key={key} className={`bg-gray-900 border rounded-xl p-6 relative ${isCurrentPlan ? "border-indigo-500" : "border-gray-800"}`}>
              {isCurrentPlan && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full">Current Plan</span>}
              <h3 className="font-bold text-white text-lg">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2 mb-4"><span className="text-3xl font-bold text-white">${plan.price}</span><span className="text-gray-500 text-sm">/month</span></div>
              <ul className="space-y-2 mb-6">
                {[`${plan.builds} builds / month`, `${plan.storage} MB storage`, "APK + AAB builds"].map((f) => (<li key={f} className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="w-4 h-4 text-green-400 shrink-0" />{f}</li>))}
              </ul>
              {!isCurrentPlan ? (<Link href={`/billing/plans?plan=${key}`} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"><Zap className="w-4 h-4" />Upgrade to {plan.name}</Link>) : (<div className="w-full text-center text-sm text-gray-500 py-2.5">Active plan</div>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
