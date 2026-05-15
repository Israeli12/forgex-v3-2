import { createClient } from "@/lib/supabase/server";
export default async function AnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: builds } = await supabase.from("builds").select("status, build_type, triggered_at, duration_seconds").eq("user_id", user!.id).order("triggered_at", { ascending: false });
  const total = builds?.length || 0;
  const success = builds?.filter((b) => b.status === "success").length || 0;
  const failed = builds?.filter((b) => b.status === "failed").length || 0;
  const successRate = total > 0 ? Math.round((success / total) * 100) : 0;
  const avgDuration = builds && builds.length > 0 ? Math.round(builds.filter((b) => b.duration_seconds).reduce((acc, b) => acc + (b.duration_seconds || 0), 0) / (builds.filter((b) => b.duration_seconds).length || 1)) : 0;
  const apkCount = builds?.filter((b) => b.build_type === "apk").length || 0;
  const aabCount = builds?.filter((b) => b.build_type === "aab").length || 0;
  const last7Days = Array.from({ length: 7 }, (_, i) => { const date = new Date(); date.setDate(date.getDate() - (6 - i)); const dateStr = date.toISOString().split("T")[0]; return { day: date.toLocaleDateString("en-US", { weekday: "short" }), count: builds?.filter((b) => b.triggered_at?.split("T")[0] === dateStr).length || 0 }; });
  const maxCount = Math.max(...last7Days.map((d) => d.count), 1);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Analytics</h1><p className="text-gray-400 text-sm mt-1">Your build performance overview</p></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{ label: "Total Builds", value: total, color: "text-white" }, { label: "Success Rate", value: `${successRate}%`, color: "text-green-400" }, { label: "Failed Builds", value: failed, color: "text-red-400" }, { label: "Avg Duration", value: `${avgDuration}s`, color: "text-indigo-400" }].map(({ label, value, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4"><p className="text-xs text-gray-500 mb-1">{label}</p><p className={`text-2xl font-bold ${color}`}>{value}</p></div>
        ))}
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="font-semibold text-white mb-6">Builds Last 7 Days</h2>
        <div className="flex items-end gap-3 h-32">
          {last7Days.map(({ day, count }) => (
            <div key={day} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500">{count}</span>
              <div className="w-full bg-gray-800 rounded-t-md"><div className="bg-indigo-500 rounded-t-md transition-all" style={{ height: `${Math.max((count / maxCount) * 80, count > 0 ? 8 : 0)}px` }} /></div>
              <span className="text-xs text-gray-500">{day}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[{ title: "Build Types", items: [{ label: "APK", count: apkCount, color: "bg-indigo-500" }, { label: "AAB", count: aabCount, color: "bg-purple-500" }] }, { title: "Build Results", items: [{ label: "Success", count: success, color: "bg-green-500" }, { label: "Failed", count: failed, color: "bg-red-500" }, { label: "Other", count: total - success - failed, color: "bg-gray-500" }] }].map(({ title, items }) => (
          <div key={title} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h2 className="font-semibold text-white mb-4">{title}</h2>
            <div className="space-y-3">
              {items.map(({ label, count, color }) => (
                <div key={label}><div className="flex justify-between text-sm mb-1"><span className="text-gray-300">{label}</span><span className="text-gray-500">{count}</span></div><div className="w-full bg-gray-800 rounded-full h-2"><div className={`${color} h-2 rounded-full`} style={{ width: `${total > 0 ? (count / total) * 100 : 0}%` }} /></div></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
