import { createClient } from "@/lib/supabase/server";
import AnnouncementComposer from "@/components/admin/AnnouncementComposer";
import { formatDate } from "@/lib/utils/format";

const typeStyle: Record<string, string> = { info: "bg-blue-500/10 text-blue-400 border-blue-500/20", warning: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", success: "bg-green-500/10 text-green-400 border-green-500/20", error: "bg-red-500/10 text-red-400 border-red-500/20" };

export default async function AnnouncementsPage() {
  const supabase = await createClient();
  const { data: announcements } = await supabase.from("announcements").select("*").order("created_at", { ascending: false });

  return (
    <div className="space-y-6 max-w-3xl">
      <div><h1 className="text-2xl font-bold text-white">Announcements</h1><p className="text-gray-400 text-sm mt-1">Broadcast messages to all users</p></div>
      <AnnouncementComposer />
      <div className="space-y-3">
        {announcements?.map((a: any) => (
          <div key={a.id} className={`border rounded-xl p-4 ${typeStyle[a.type] || typeStyle.info}`}>
            <div className="flex items-start justify-between gap-2">
              <div><p className="text-sm font-semibold">{a.title}</p><p className="text-xs mt-1 opacity-80">{a.message}</p></div>
              <div className="text-right shrink-0"><span className={`text-xs px-2 py-0.5 rounded-full border font-medium capitalize ${typeStyle[a.type]}`}>{a.type}</span><p className="text-xs opacity-60 mt-1">{formatDate(a.created_at)}</p></div>
            </div>
          </div>
        ))}
        {!announcements?.length && <p className="text-gray-500 text-sm text-center py-8">No announcements yet.</p>}
      </div>
    </div>
  );
}
