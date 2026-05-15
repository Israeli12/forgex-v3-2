import PlanEditor from "@/components/admin/PlanEditor";
import { PLANS } from "@/lib/utils/constants";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminPlanDetailPage({ params }: { params: { id: string } }) {
  const plan = (PLANS as any)[params.id];
  if (!plan) notFound();
  return (
    <div className="max-w-md space-y-6">
      <div className="flex items-center gap-3"><Link href="/admin/plans" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><h1 className="text-2xl font-bold text-white capitalize">{params.id} Plan</h1></div>
      <PlanEditor planKey={params.id} initialData={plan} />
    </div>
  );
}
