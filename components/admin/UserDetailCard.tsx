import { Mail, Calendar, Shield, Zap, HardDrive } from "lucide-react";
import { formatDate, formatBytes } from "@/lib/utils/format";
interface AdminUser { id: string; email: string; full_name?: string; plan: string; role: string; builds_used: number; builds_limit: number; storage_used: number; storage_limit: number; created_at: string; github_username?: string; }
const planStyle: Record<string, string> = { pro: "bg-indigo-500/10 text-indigo-400", team: "bg-purple-500/10 text-purple-400", free: "bg-gray-700 text-gray-400" };
export default function UserDetailCard({ user }: { user: AdminUser }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-indigo-600/20 rounded-full flex items-center justify-center text-2xl font-bold text-indigo-400">{(user.full_name || user.email)[0].toUpperCase()}</div>
        <div><h2 className="text-xl font-bold text-white">{user.full_name || "—"}</h2><p className="text-gray-400 text-sm">{user.email}</p></div>
        <span className={`ml-auto text-xs px-2.5 py-1 rounded-full font-medium ${planStyle[user.plan] || planStyle.free}`}>{user.plan}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[{ icon: Mail, label: "Email", value: user.email }, { icon: Shield, label: "Role", value: user.role }, { icon: Calendar, label: "Joined", value: formatDate(user.created_at) }, { icon: Zap, label: "Builds Used", value: `${user.builds_used} / ${user.builds_limit}` }].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-gray-800 rounded-lg p-3"><div className="flex items-center gap-2 mb-1"><Icon className="w-3.5 h-3.5 text-gray-500" /><span className="text-xs text-gray-500">{label}</span></div><p className="text-sm text-white">{value}</p></div>
        ))}
      </div>
      <div><p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><HardDrive className="w-3 h-3" />Storage</p><div className="w-full bg-gray-800 rounded-full h-2"><div className="bg-purple-500 h-2 rounded-full" style={{ width: `${Math.min((user.storage_used / user.storage_limit) * 100, 100)}%` }} /></div><div className="flex justify-between text-xs text-gray-500 mt-1"><span>{formatBytes(user.storage_used)}</span><span>{formatBytes(user.storage_limit)}</span></div></div>
    </div>
  );
}
