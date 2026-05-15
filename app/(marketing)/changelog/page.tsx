const changelog = [{ version: "1.0.0", date: "May 2026", tag: "Launch", tagColor: "bg-green-500/10 text-green-400", changes: ["Initial launch of ForgeX Studio", "Flutter APK + AAB builds", "React Native APK + AAB builds", "Cordova + Ionic APK builds", "ZIP upload support", "GitHub repo integration", "Realtime build logs", "Cloudflare R2 artifact storage", "Browser device emulator preview", "Stripe billing integration", "API key support"] }];
export default function ChangelogPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <div className="mb-16"><h1 className="text-4xl font-bold text-white mb-4">Changelog</h1><p className="text-gray-400">Every update to ForgeX Studio</p></div>
      <div className="space-y-12">
        {changelog.map((release) => (
          <div key={release.version} className="relative pl-6 border-l border-gray-800">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-indigo-500 rounded-full" />
            <div className="flex items-center gap-3 mb-4"><h2 className="text-xl font-bold text-white">v{release.version}</h2><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${release.tagColor}`}>{release.tag}</span><span className="text-sm text-gray-500">{release.date}</span></div>
            <ul className="space-y-2">{release.changes.map((change) => (<li key={change} className="flex items-start gap-2 text-sm text-gray-400"><span className="text-indigo-400 mt-0.5">→</span>{change}</li>))}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
