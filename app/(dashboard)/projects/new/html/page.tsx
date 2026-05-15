"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe, HelpCircle } from "lucide-react";
import HtmlZipUploader from "@/components/html/HtmlZipUploader";
import ForgeXConfigForm from "@/components/html/ForgeXConfigForm";

type Step = "upload" | "configure" | "build";

export default function NewHtmlProjectPage() {
  const [step, setStep] = useState<Step>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [framework, setFramework] = useState("html");
  const [projectName, setProjectName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFileReady = (f: File, fw: string) => {
    setFile(f); setFramework(fw);
    if (!projectName) setProjectName(f.name.replace(".zip", "").replace(/[-_]/g, " "));
  };

  const handleCreateProject = async () => {
    if (!file || !projectName) return;
    setLoading(true);

    // Upload ZIP
    const form = new FormData();
    form.append("file", file);
    const uploadRes = await fetch("/api/upload", { method: "POST", body: form });
    const { url: zipUrl } = await uploadRes.json();

    // Create project
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: projectName, framework, source: "zip", zip_url: zipUrl }),
    });
    const { project } = await res.json();
    setLoading(false);
    router.push(`/projects/${project.id}`);
  };

  const steps: { key: Step; label: string }[] = [
    { key: "upload", label: "Upload ZIP" },
    { key: "configure", label: "App Config" },
    { key: "build", label: "Create" },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/projects/new" className="text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Globe className="w-5 h-5 text-indigo-400" />HTML / CSS / JS App</h1>
          <p className="text-gray-400 text-sm mt-0.5">Wrap your web project into a signed Android APK or AAB</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {steps.map(({ key, label }, i) => {
          const active = step === key;
          const done = steps.findIndex((s) => s.key === step) > i;
          return (
            <div key={key} className="flex items-center gap-2 flex-1">
              <div className={`flex items-center gap-2 ${active ? "text-indigo-400" : done ? "text-green-400" : "text-gray-600"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${active ? "border-indigo-500 bg-indigo-600/20 text-indigo-400" : done ? "border-green-500 bg-green-500/20 text-green-400" : "border-gray-700 text-gray-600"}`}>
                  {done ? "✓" : i + 1}
                </div>
                <span className="text-xs font-medium hidden sm:block">{label}</span>
              </div>
              {i < steps.length - 1 && <div className={`flex-1 h-px ${done ? "bg-green-500/40" : "bg-gray-800"}`} />}
            </div>
          );
        })}
      </div>

      {/* Step: Upload */}
      {step === "upload" && (
        <div className="space-y-4">
          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4">
            <p className="text-sm text-indigo-300 font-medium mb-2">📦 What goes in your ZIP?</p>
            <ul className="text-xs text-gray-400 space-y-1">
              <li>✅ <code className="text-indigo-400">index.html</code> — your main HTML file (required)</li>
              <li>✅ <code className="text-indigo-400">forgex.json</code> — app config file (required)</li>
              <li>📁 <code className="text-gray-400">style.css</code>, <code className="text-gray-400">app.js</code>, assets, etc.</li>
              <li>🖼️ <code className="text-gray-400">assets/icon.png</code> — 1024×1024 app icon</li>
              <li>🖼️ <code className="text-gray-400">assets/splash.png</code> — 2732×2732 splash screen</li>
            </ul>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-white">Don&apos;t have a forgex.json yet?</p>
            <button onClick={() => setStep("configure")} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              <HelpCircle className="w-3.5 h-3.5" />Generate one
            </button>
          </div>
          <HtmlZipUploader onReady={handleFileReady} />
          {file && (
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Project Name</label>
              <input value={projectName} onChange={(e) => setProjectName(e.target.value)}
                placeholder="My Snake Game"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" />
            </div>
          )}
          <button onClick={() => setStep("build")} disabled={!file || !projectName}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors">
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step: Configure — generate forgex.json */}
      {step === "configure" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-white">Generate forgex.json</h2>
              <p className="text-xs text-gray-400 mt-0.5">Fill in your app details, download the file, add it to your ZIP root</p>
            </div>
            <button onClick={() => setStep("upload")} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">← Back to upload</button>
          </div>
          <ForgeXConfigForm />
        </div>
      )}

      {/* Step: Create */}
      {step === "build" && file && (
        <div className="space-y-4">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
            <h2 className="font-semibold text-white">Ready to create</h2>
            {[
              { label: "Project Name", value: projectName },
              { label: "File", value: file.name },
              { label: "Size", value: `${(file.size / 1024 / 1024).toFixed(2)} MB` },
              { label: "Framework", value: framework === "html" ? "HTML / CSS / JS" : framework },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b border-gray-800 last:border-0">
                <span className="text-sm text-gray-400">{label}</span>
                <span className="text-sm text-white">{value}</span>
              </div>
            ))}
          </div>
          <button onClick={handleCreateProject} disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? "Creating project..." : "Create Project & Build →"}
          </button>
        </div>
      )}
    </div>
  );
}
