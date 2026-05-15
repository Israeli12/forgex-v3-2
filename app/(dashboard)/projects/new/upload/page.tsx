"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FRAMEWORKS } from "@/lib/utils/constants";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import DropZone from "@/components/upload/DropZone";
export default function NewUploadProjectPage() {
  const [name, setName] = useState(""); const [description, setDescription] = useState(""); const [framework, setFramework] = useState(""); const [file, setFile] = useState<File | null>(null); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const router = useRouter(); const supabase = createClient();
  const handleCreate = async () => {
    if (!name || !framework || !file) { setError("Please fill in all fields and upload a ZIP"); return; }
    setLoading(true); setError("");
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const filePath = `${user!.id}/${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage.from("project-zips").upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from("project-zips").getPublicUrl(filePath);
      const { data, error: dbError } = await supabase.from("projects").insert({ user_id: user!.id, name, description, framework, source: "zip", zip_url: publicUrl }).select().single();
      if (dbError) throw dbError;
      router.push(`/projects/${data.id}`);
    } catch (err: any) { setError(err.message); setLoading(false); }
  };
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3"><Link href="/projects/new" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-2xl font-bold text-white">Upload ZIP Project</h1><p className="text-gray-400 text-sm mt-0.5">Upload your app source code as a ZIP</p></div></div>
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3">{error}</div>}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div><label className="text-sm text-gray-400 mb-1 block">Project Name *</label><input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="My Awesome App" /></div>
        <div><label className="text-sm text-gray-400 mb-1 block">Description</label><input value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Optional" /></div>
        <div><label className="text-sm text-gray-400 mb-2 block">Framework *</label><div className="grid grid-cols-2 gap-2">{FRAMEWORKS.map((f) => (<button key={f.value} onClick={() => setFramework(f.value)} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition-all ${framework === f.value ? "border-indigo-500 bg-indigo-600/20 text-white" : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"}`}><span>{f.icon}</span>{f.label}</button>))}</div></div>
        <div><label className="text-sm text-gray-400 mb-2 block">ZIP File *</label><DropZone onFile={setFile} file={file} onClear={() => setFile(null)} /></div>
        <button onClick={handleCreate} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">{loading ? "Creating project..." : "Create Project"}</button>
      </div>
    </div>
  );
}
