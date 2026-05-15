import { createClient } from "@/lib/supabase/server";
import StorageUsageTable from "@/components/admin/StorageUsageTable";
import { formatBytes } from "@/lib/utils/format";
import { HardDrive } from "lucide-react";

export default async function AdminStoragePage() {
  const supabase = await createClient();
  const { data: users } = await supabase.from("users").select("id, email, full_name, storage_used, storage_limit").order("storage_used", { ascending: false }).limit(100);
  const { count: artifactCount } = await supabase.from("artifacts").select("*", { count: "exact", head: true });
  const totalStorage = users?.reduce((acc, u: any) => acc + (u.storage_used || 0), 0) || 0;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Storage</h1><p className="text-gray-400 text-sm mt-1">Platform-wide storage usage</p></div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="flex items-center gap-2 mb-2"><HardDrive className="w-4 h-4 text-purple-400" /><span className="text-xs text-gray-500">Total Storage Used</span></div><p className="text-2xl font-bold text-white">{formatBytes(totalStorage)}</p></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="flex items-center gap-2 mb-2"><span className="text-xs text-gray-500">Total Artifacts</span></div><p className="text-2xl font-bold text-white">{artifactCount || 0}</p></div>
      </div>
      <StorageUsageTable entries={(users || []).map((u: any) => ({ ...u, artifact_count: 0 }))} />
    </div>
  );
}
