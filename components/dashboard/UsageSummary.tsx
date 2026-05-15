interface Props { buildsUsed: number; buildsLimit: number; storageUsed: number; storageLimit: number; plan: string; }
export default function UsageSummary({ buildsUsed, buildsLimit, storageUsed, storageLimit, plan }: Props) {
  const buildsPct = Math.min((buildsUsed / buildsLimit) * 100, 100);
  const storagePct = Math.min((storageUsed / storageLimit) * 100, 100);
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between"><h3 className="font-semibold text-white">Usage</h3><span className="text-xs bg-indigo-600/20 text-indigo-400 px-2.5 py-0.5 rounded-full capitalize border border-indigo-500/20">{plan}</span></div>
      <div className="space-y-3">
        <div><div className="flex justify-between text-xs mb-1.5"><span className="text-gray-400">Builds</span><span className="text-gray-500">{buildsUsed} / {buildsLimit}</span></div><div className="w-full bg-gray-800 rounded-full h-1.5"><div className={`h-1.5 rounded-full transition-all ${buildsPct > 90 ? "bg-red-500" : buildsPct > 70 ? "bg-yellow-500" : "bg-indigo-500"}`} style={{ width: `${buildsPct}%` }} /></div></div>
        <div><div className="flex justify-between text-xs mb-1.5"><span className="text-gray-400">Storage</span><span className="text-gray-500">{(storageUsed / 1024 / 1024).toFixed(0)} / {(storageLimit / 1024 / 1024).toFixed(0)} MB</span></div><div className="w-full bg-gray-800 rounded-full h-1.5"><div className={`h-1.5 rounded-full transition-all ${storagePct > 90 ? "bg-red-500" : storagePct > 70 ? "bg-yellow-500" : "bg-purple-500"}`} style={{ width: `${storagePct}%` }} /></div></div>
      </div>
    </div>
  );
}
