import { getAllBuilds } from "@/lib/admin/builds";
import { formatDate } from "@/lib/utils/format";
export default async function AdminBuildsPage() {
  const { builds, count } = await getAllBuilds();
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">All Builds</h1><p className="text-gray-400 text-sm mt-1">{count} total builds</p></div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="grid grid-cols-5 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide"><span className="col-span-2">Project</span><span>User</span><span>Type</span><span>Status</span></div>
        <div className="divide-y divide-gray-800">
          {builds.map((build: any) => (
            <div key={build.id} className="grid grid-cols-5 px-4 py-3 items-center">
              <div className="col-span-2"><p className="text-sm text-white font-medium">{build.projects?.name}</p><p className="text-xs text-gray-500">{formatDate(build.triggered_at)}</p></div>
              <span className="text-xs text-gray-400 truncate">{build.users?.email}</span>
              <span className="text-sm text-gray-300 uppercase">{build.build_type}</span>
              <span className={`text-xs px-2 py-1 rounded capitalize w-fit font-medium ${build.status === "success" ? "bg-green-500/10 text-green-400" : build.status === "failed" ? "bg-red-500/10 text-red-400" : "bg-gray-700 text-gray-400"}`}>{build.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
