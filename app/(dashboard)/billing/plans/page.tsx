"use client";
import { useSearchParams } from "next/navigation";
import { Loader } from "lucide-react";
import { useState } from "react";
import { PLANS } from "@/lib/utils/constants";
import PlanCard from "@/components/billing/PlanCard";

export default function PlansPage() {
  const params = useSearchParams();
  const suggested = params.get("plan") || "";
  const [loading, setLoading] = useState(false);
  const handleUpgrade = async (planKey: string) => {
    setLoading(true);
    const res = await fetch("/api/billing/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: planKey }) });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else setLoading(false);
  };
  return (
    <div className="max-w-4xl space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Choose a Plan</h1><p className="text-gray-400 text-sm mt-1">Upgrade to unlock more builds, storage, and features.</p></div>
      {loading && <div className="flex items-center gap-2 text-indigo-400 text-sm"><Loader className="w-4 h-4 animate-spin" />Redirecting to checkout...</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(PLANS).map(([key, plan]) => (
          <div key={key} onClick={() => key !== "free" && handleUpgrade(key)} className={key !== "free" ? "cursor-pointer" : ""}>
            <PlanCard planKey={key} {...plan} current={suggested === key} />
          </div>
        ))}
      </div>
    </div>
  );
}
