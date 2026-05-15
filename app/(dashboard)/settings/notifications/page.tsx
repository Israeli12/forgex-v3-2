import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function Page() {
  return (
    <div className="max-w-xl space-y-6">
      <div className="flex items-center gap-3"><Link href="/settings" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><h1 className="text-2xl font-bold text-white capitalize">notifications</h1></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center"><p className="text-gray-500 text-sm">Coming soon</p></div>
    </div>
  );
}
