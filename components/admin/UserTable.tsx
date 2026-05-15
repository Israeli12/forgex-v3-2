import Link from "next/link";
import { formatDate } from "@/lib/utils/format";
interface AdminUser { id: string; email: string; full_name?: string; plan: string; role: string; builds_used: number; builds_limit: number; created_at: string; }
const planStyle: Record<string, string> = { pro: "bg-indigo-500/10 text-indigo-400", team: "bg-purple-500/10 text-purple-400", free: "bg-gray-700 text-gray-400" };
export default function UserTable({ users }: { users: AdminUser[] }) {
  if (!users || users.length === 0) return <div className="text-center py-10 text-gray-500 text-sm">No users found.</div>;
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="grid grid-cols-6 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
        <span className="col-span-2">User</span><span>Plan</span><span>Role</span><span>Builds</span><span>Joined</span>
      </div>
      <div className="divide-y divide-gray-800">
        {users.map((user) => (
          <Link key={user.id} href={`/admin/users/${user.id}`} className="grid grid-cols-6 px-4 py-3 hover:bg-gray-800/50 transition-colors items-center">
            <div className="col-span-2"><p className="text-sm text-white font-medium">{user.full_name || "—"}</p><p className="text-xs text-gray-500">{user.email}</p></div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium w-fit ${planStyle[user.plan] || planStyle.free}`}>{user.plan}</span>
            <span className="text-xs text-gray-400 capitalize">{user.role}</span>
            <span className="text-sm text-gray-400">{user.builds_used}/{user.builds_limit}</span>
            <span className="text-xs text-gray-500">{formatDate(user.created_at)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
