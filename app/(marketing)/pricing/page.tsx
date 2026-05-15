import Link from "next/link";
import { CheckCircle, Zap } from "lucide-react";
import { PLANS } from "@/lib/utils/constants";
export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="text-center mb-16"><h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1><p className="text-gray-400 text-lg">Start free. Scale when you need to.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(PLANS).map(([key, plan]) => (
          <div key={key} className={`bg-gray-900 border rounded-2xl p-8 relative ${key === "pro" ? "border-indigo-500 scale-105" : "border-gray-800"}`}>
            {key === "pro" && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full">Most Popular</span>}
            <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-6"><span className="text-4xl font-bold text-white">${plan.price}</span><span className="text-gray-500">/month</span></div>
            <ul className="space-y-3 mb-8">
              {[`${plan.builds} builds per month`, `${plan.storage} MB storage`, "APK + AAB builds", "Browser emulator preview"].map((f) => (<li key={f} className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="w-4 h-4 text-green-400 shrink-0" />{f}</li>))}
            </ul>
            <Link href="/signup" className={`w-full flex items-center justify-center gap-2 font-medium py-3 rounded-xl transition-colors text-sm ${key === "pro" ? "bg-indigo-600 hover:bg-indigo-500 text-white" : "bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white"}`}>
              {key === "free" ? "Get Started Free" : <><Zap className="w-4 h-4" />Get {plan.name}</>}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
