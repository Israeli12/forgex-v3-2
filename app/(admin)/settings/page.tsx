import FeatureFlagToggle from "@/components/admin/FeatureFlagToggle";
import { createClient } from "@/lib/supabase/server";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: flags } = await supabase.from("feature_flags").select("*").order("key");

  return (
    <div className="space-y-6 max-w-2xl">
      <div><h1 className="text-2xl font-bold text-white">Platform Settings</h1><p className="text-gray-400 text-sm mt-1">Feature flags and system configuration</p></div>
      {flags && flags.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Feature Flags</h2>
          {flags.map((flag: any) => <FeatureFlagToggle key={flag.id} flag={flag} />)}
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center text-gray-500 text-sm">No feature flags configured.</div>
      )}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-white">Environment</h2>
        {[{ label: "App URL", value: process.env.NEXT_PUBLIC_APP_URL || "—" }, { label: "R2 Bucket", value: process.env.R2_BUCKET_NAME || "—" }, { label: "Supabase URL", value: process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ Set" : "❌ Missing" }, { label: "Stripe", value: process.env.STRIPE_SECRET_KEY ? "✅ Set" : "❌ Missing" }].map(({ label, value }) => (
          <div key={label} className="flex justify-between py-2 border-b border-gray-800 last:border-0"><span className="text-sm text-gray-400">{label}</span><span className="text-sm text-white font-mono text-xs">{value}</span></div>
        ))}
      </div>
    </div>
  );
}
