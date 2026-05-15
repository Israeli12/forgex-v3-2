"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { BUILD_TYPES } from "@/lib/utils/constants";
interface Props { projectId: string; open: boolean; onClose: () => void; defaultBranch?: string; }
export default function TriggerBuildModal({ projectId, open, onClose, defaultBranch = "main" }: Props) {
  const [buildType, setBuildType] = useState("apk");
  const [branch, setBranch] = useState(defaultBranch);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const handleTrigger = async () => {
    setLoading(true); setError("");
    const res = await fetch("/api/github/trigger", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectId, buildType, branch }) });
    const data = await res.json();
    if (!res.ok) { setError(data.error); setLoading(false); return; }
    onClose();
    router.push(`/builds/${data.buildId}`);
  };
  return (
    <Modal open={open} onClose={onClose} title="Trigger New Build">
      <div className="space-y-4">
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3">{error}</div>}
        <div>
          <label className="text-sm text-gray-400 mb-2 block">Build Type</label>
          <div className="grid grid-cols-2 gap-2">
            {BUILD_TYPES.map((t) => (
              <button key={t.value} onClick={() => setBuildType(t.value)} className={`px-3 py-2.5 rounded-lg border text-sm transition-all ${buildType === t.value ? "border-indigo-500 bg-indigo-600/20 text-white" : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"}`}>
                <p className="font-medium">{t.label}</p>
                <p className="text-xs opacity-60 mt-0.5">{t.desc}</p>
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-400 mb-1 block">Branch</label>
          <input value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="main" />
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button className="flex-1" onClick={handleTrigger} loading={loading}>Build {buildType.toUpperCase()}</Button>
        </div>
      </div>
    </Modal>
  );
}
