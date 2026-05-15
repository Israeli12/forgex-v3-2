import GitHubQuotaBar from "@/components/admin/GitHubQuotaBar";
import { formatDate } from "@/lib/utils/format";

export default async function AdminGitHubPage() {
  let quota = { used: 0, total: 2000, resetAt: "" };
  try {
    const res = await fetch("https://api.github.com/rate_limit", { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }, next: { revalidate: 60 } });
    if (res.ok) {
      const data = await res.json();
      const actions = data.resources?.actions || data.rate;
      quota = { used: actions.limit - actions.remaining, total: actions.limit, resetAt: new Date(actions.reset * 1000).toLocaleString() };
    }
  } catch {}

  return (
    <div className="space-y-6 max-w-2xl">
      <div><h1 className="text-2xl font-bold text-white">GitHub Integration</h1><p className="text-gray-400 text-sm mt-1">Manage GitHub Actions and rate limits</p></div>
      <GitHubQuotaBar used={quota.used} total={quota.total} resetAt={quota.resetAt} />
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-white">Configuration</h2>
        {[{ label: "GitHub Token", value: process.env.GITHUB_TOKEN ? "✅ Configured" : "❌ Missing" }, { label: "Webhook Secret", value: process.env.GITHUB_WEBHOOK_SECRET ? "✅ Configured" : "❌ Missing" }, { label: "Client ID", value: process.env.GITHUB_CLIENT_ID ? "✅ Configured" : "❌ Missing" }].map(({ label, value }) => (
          <div key={label} className="flex justify-between py-2 border-b border-gray-800 last:border-0"><span className="text-sm text-gray-400">{label}</span><span className="text-sm text-white">{value}</span></div>
        ))}
      </div>
    </div>
  );
}
