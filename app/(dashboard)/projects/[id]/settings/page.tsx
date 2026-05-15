import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Key, Trash2 } from "lucide-react";
import DangerZone from "@/components/settings/DangerZone";

export default async function ProjectSettingsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: project } = await supabase.from("projects").select("*").eq("id", params.id).eq("user_id", user!.id).single();
  if (!project) notFound();

  const { data: keystore } = await supabase.from("keystores").select("alias, created_at").eq("project_id", params.id).eq("user_id", user!.id).single();

  const frameworkLabels: Record<string, string> = { flutter: "Flutter", react_native: "React Native", ionic: "Ionic", capacitor: "Capacitor", cordova: "Cordova", html: "HTML / CSS / JS" };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/projects/${params.id}`} className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link>
        <div><h1 className="text-2xl font-bold text-white">Project Settings</h1><p className="text-gray-400 text-sm">{project.name}</p></div>
      </div>

      {/* Project Info */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold text-white">Project Info</h2>
        {[
          { label: "Name", value: project.name },
          { label: "Framework", value: frameworkLabels[project.framework] || project.framework },
          { label: "Source", value: project.source === "github" ? "GitHub" : "ZIP Upload" },
          { label: "App ID", value: project.app_id || "—" },
          { label: "Default Branch", value: project.default_branch || "main" },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between py-2 border-b border-gray-800 last:border-0">
            <span className="text-sm text-gray-400">{label}</span>
            <span className="text-sm text-white font-mono text-xs">{value}</span>
          </div>
        ))}
      </div>

      {/* Keystore */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Key className="w-4 h-4 text-indigo-400" />
          <h2 className="font-semibold text-white">Signing Keystore</h2>
        </div>
        {keystore ? (
          <div className="space-y-3">
            <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3">
              <p className="text-sm text-green-400 font-medium">✅ Keystore generated</p>
              <p className="text-xs text-gray-500 mt-1">Alias: <code className="text-gray-300">{keystore.alias}</code></p>
              <p className="text-xs text-gray-500">All builds for this project use this keystore consistently.</p>
            </div>
            <a href={`/api/keystore?project_id=${params.id}`}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors w-fit">
              <Download className="w-4 h-4" />Download .jks file
            </a>
            <p className="text-xs text-gray-600">Keep this file safe. You&apos;ll need it to publish updates to the Play Store from outside ForgeX.</p>
          </div>
        ) : (
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-sm text-gray-400">No keystore yet. A keystore will be automatically generated on your first build.</p>
          </div>
        )}
      </div>

      {/* Danger Zone */}
      <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-red-400" />
          <h2 className="font-semibold text-red-400">Danger Zone</h2>
        </div>
        <p className="text-sm text-gray-400">Deleting this project will remove all builds, artifacts, and the associated keystore. This cannot be undone.</p>
        <Link href={`/api/projects/${params.id}/delete`}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors w-fit">
          <Trash2 className="w-4 h-4" />Delete Project
        </Link>
      </div>
    </div>
  );
}
