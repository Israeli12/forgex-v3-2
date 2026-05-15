import { CheckCircle, Zap } from "lucide-react";
import Link from "next/link";
interface Props { planKey: string; name: string; price: number; builds: number; storage: number; current?: boolean; }
export default function PlanCard({ planKey, name, price, builds, storage, current = false }: Props) {
  const features = [`${builds} builds / month`, `${storage} MB storage`, "APK + AAB builds", "Realtime build logs", "Cloudflare R2 storage"];
  return (
    <div className={`relative bg-gray-900 border rounded-xl p-6 flex flex-col ${current ? "border-indigo-500" : "border-gray-800"}`}>
      {current && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full">Current Plan</span>}
      <h3 className="font-bold text-white text-lg">{name}</h3>
      <div className="flex items-baseline gap-1 mt-2 mb-4"><span className="text-3xl font-bold text-white">${price}</span><span className="text-gray-500 text-sm">/month</span></div>
      <ul className="space-y-2 mb-6 flex-1">
        {features.map((f) => (<li key={f} className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="w-4 h-4 text-green-400 shrink-0" />{f}</li>))}
      </ul>
      {current ? (<div className="w-full text-center text-sm text-gray-500 py-2.5">Active plan</div>) : (<Link href={`/billing/plans?plan=${planKey}`} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"><Zap className="w-4 h-4" />Upgrade to {name}</Link>)}
    </div>
  );
}
