import { getAllUsers } from "@/lib/admin/users";
import Link from "next/link";
import { formatDate } from "@/lib/utils/format";
export default async function AdminUsersPage() {
  const { users, count } = await getAllUsers();
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Users</h1><p className="text-gray-400 text-sm mt-1">{count} total users</p></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span className="col-span-2">User</span><span>Plan</span><span>Builds</span><span>Joined</span></div>
        <div className="divide-y divide-gray-800">
          {users.map((user: any) => (
            <Link key={user.id} href={`/admin/users/${user.id}`} className="grid grid-cols-5 px-4 py-3 hover:bg-gray-800/50 transition-colors items-center">
              <div className="col-span-2"><p className="text-sm text-white font-medium">{user.full_name || "—"}</p><p className="text-xs text-gray-500">{user.email}</p></div>
              <span className={`text-xs px-2 py-1 rounded capitalize w-fit font-medium ${user.plan === "pro" ? "bg-indigo-500/10 text-indigo-400" : user.plan === "team" ? "bg-purple-500/10 text-purple-400" : "bg-gray-700 text-gray-400"}`}>{user.plan}</span>
              <span className="text-sm text-gray-400">{user.builds_used}/{user.builds_limit}</span>
              <span className="text-sm text-gray-400">{formatDate(user.created_at)}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
