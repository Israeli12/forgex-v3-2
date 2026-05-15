import { PLANS } from "@/lib/utils/constants";
import PlanEditor from "@/components/admin/PlanEditor";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function AdminPlansPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Plans</h1><p className="text-gray-400 text-sm mt-1">Configure pricing and limits</p></div>
        <Link href="/admin/plans/new" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"><Plus className="w-4 h-4" />New Plan</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(PLANS).map(([key, plan]) => <PlanEditor key={key} planKey={key} initialData={plan} />)}
      </div>
    </div>
  );
}
