"use client";
import { useState } from "react";
import { Download, ChevronDown, ChevronUp, Info } from "lucide-react";
import { ANDROID_PERMISSIONS, CAPACITOR_PLUGINS, ANDROID_VERSIONS } from "@/lib/utils/constants";

interface ForgeXConfig {
  appId: string; appName: string; version: string; versionCode: number;
  buildType: "apk" | "aab" | "both"; minSdkVersion: number; targetSdkVersion: number;
  orientation: "portrait" | "landscape" | "any"; backgroundColor: string;
  fullscreen: boolean; allowHttp: boolean;
  statusBar: { color: string; style: "dark" | "light" };
  splashDuration: number; icon: string; splash: string;
  permissions: string[]; plugins: string[]; allowNavigation: string[];
}

const DEFAULT: ForgeXConfig = {
  appId: "", appName: "", version: "1.0.0", versionCode: 1,
  buildType: "apk", minSdkVersion: 22, targetSdkVersion: 34,
  orientation: "portrait", backgroundColor: "#ffffff",
  fullscreen: false, allowHttp: false,
  statusBar: { color: "#000000", style: "dark" },
  splashDuration: 2000, icon: "./assets/icon.png", splash: "./assets/splash.png",
  permissions: ["INTERNET"], plugins: [], allowNavigation: [],
};

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-800 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 bg-gray-900 hover:bg-gray-800 transition-colors">
        <span className="font-semibold text-white text-sm">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="p-5 bg-gray-950 space-y-4">{children}</div>}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs text-gray-400 font-medium mb-1.5 block">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-600 mt-1 flex items-center gap-1"><Info className="w-3 h-3" />{hint}</p>}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text" }: { value: string | number; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 placeholder-gray-600" />
  );
}

export default function ForgeXConfigForm() {
  const [config, setConfig] = useState<ForgeXConfig>(DEFAULT);
  const [navInput, setNavInput] = useState("");

  const set = <K extends keyof ForgeXConfig>(key: K, value: ForgeXConfig[K]) =>
    setConfig((c) => ({ ...c, [key]: value }));

  const togglePermission = (perm: string) =>
    set("permissions", config.permissions.includes(perm)
      ? config.permissions.filter((p) => p !== perm)
      : [...config.permissions, perm]);

  const togglePlugin = (plugin: string) =>
    set("plugins", config.plugins.includes(plugin)
      ? config.plugins.filter((p) => p !== plugin)
      : [...config.plugins, plugin]);

  const addNavUrl = () => {
    if (!navInput.trim()) return;
    set("allowNavigation", [...config.allowNavigation, navInput.trim()]);
    setNavInput("");
  };

  const handleDownload = () => {
    const output = { ...config };
    if (config.buildType === "both") {
      // Generate two files
      ["apk", "aab"].forEach((type) => {
        const blob = new Blob([JSON.stringify({ ...output, buildType: type }, null, 2)], { type: "application/json" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
        a.download = `forgex-${type}.json`; a.click();
      });
      return;
    }
    const blob = new Blob([JSON.stringify(output, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "forgex.json"; a.click();
  };

  const isValid = config.appId && config.appName && config.version && config.versionCode;

  return (
    <div className="space-y-4 max-w-2xl">
      {/* App Info */}
      <Section title="📱 App Info">
        <Field label="App Name" hint="Displayed on the device home screen">
          <Input value={config.appName} onChange={(v) => set("appName", v)} placeholder="Snake Game" />
        </Field>
        <Field label="App ID" hint="Unique reverse domain ID — cannot be changed after publishing">
          <Input value={config.appId} onChange={(v) => set("appId", v.toLowerCase().replace(/\s/g, ""))} placeholder="com.yourname.snakegame" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Version" hint="Displayed version e.g. 1.0.0">
            <Input value={config.version} onChange={(v) => set("version", v)} placeholder="1.0.0" />
          </Field>
          <Field label="Version Code" hint="Must increment on every update">
            <Input type="number" value={config.versionCode} onChange={(v) => set("versionCode", parseInt(v) || 1)} placeholder="1" />
          </Field>
        </div>
      </Section>

      {/* Build */}
      <Section title="🔨 Build Settings">
        <Field label="Build Type">
          <div className="grid grid-cols-3 gap-2">
            {([["apk", "APK", "Install directly"], ["aab", "AAB", "Play Store"], ["both", "Both", "APK + AAB"]] as const).map(([val, label, desc]) => (
              <button key={val} onClick={() => set("buildType", val)}
                className={`flex flex-col items-start p-3 rounded-lg border text-left transition-all ${config.buildType === val ? "border-indigo-500 bg-indigo-600/10" : "border-gray-700 bg-gray-800 hover:border-gray-600"}`}>
                <span className="text-sm font-bold text-white">{label}</span>
                <span className="text-xs text-gray-500">{desc}</span>
              </button>
            ))}
          </div>
        </Field>
        <Field label="Minimum Android Version" hint="Lower = more compatible, higher = more features">
          <select value={config.minSdkVersion} onChange={(e) => set("minSdkVersion", parseInt(e.target.value))}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 appearance-none">
            {ANDROID_VERSIONS.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
          </select>
        </Field>
      </Section>

      {/* Appearance */}
      <Section title="🎨 Appearance">
        <Field label="Orientation">
          <div className="flex gap-2">
            {(["portrait", "landscape", "any"] as const).map((o) => (
              <button key={o} onClick={() => set("orientation", o)}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium capitalize transition-all ${config.orientation === o ? "border-indigo-500 bg-indigo-600/10 text-white" : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"}`}>{o}</button>
            ))}
          </div>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Background Color">
            <div className="flex gap-2">
              <input type="color" value={config.backgroundColor} onChange={(e) => set("backgroundColor", e.target.value)}
                className="w-10 h-10 rounded-lg border border-gray-700 bg-gray-800 cursor-pointer p-1" />
              <Input value={config.backgroundColor} onChange={(v) => set("backgroundColor", v)} placeholder="#ffffff" />
            </div>
          </Field>
          <Field label="Status Bar Color">
            <div className="flex gap-2">
              <input type="color" value={config.statusBar.color} onChange={(e) => set("statusBar", { ...config.statusBar, color: e.target.value })}
                className="w-10 h-10 rounded-lg border border-gray-700 bg-gray-800 cursor-pointer p-1" />
              <Input value={config.statusBar.color} onChange={(v) => set("statusBar", { ...config.statusBar, color: v })} placeholder="#000000" />
            </div>
          </Field>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <button onClick={() => set("fullscreen", !config.fullscreen)}
              className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${config.fullscreen ? "bg-indigo-600" : "bg-gray-700"}`}>
              <span className="inline-block w-5 h-5 bg-white rounded-full shadow mt-0.5 transition-transform" style={{ transform: config.fullscreen ? "translateX(22px)" : "translateX(2px)" }} />
            </button>
            <span className="text-sm text-gray-300">Fullscreen</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <button onClick={() => set("statusBar", { ...config.statusBar, style: config.statusBar.style === "dark" ? "light" : "dark" })}
              className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${config.statusBar.style === "light" ? "bg-indigo-600" : "bg-gray-700"}`}>
              <span className="inline-block w-5 h-5 bg-white rounded-full shadow mt-0.5 transition-transform" style={{ transform: config.statusBar.style === "light" ? "translateX(22px)" : "translateX(2px)" }} />
            </button>
            <span className="text-sm text-gray-300">Light Status Bar</span>
          </label>
        </div>
      </Section>

      {/* Assets */}
      <Section title="🖼️ Assets">
        <Field label="Icon Path" hint="1024×1024 PNG — path relative to your ZIP root">
          <Input value={config.icon} onChange={(v) => set("icon", v)} placeholder="./assets/icon.png" />
        </Field>
        <Field label="Splash Screen Path" hint="2732×2732 PNG — path relative to your ZIP root">
          <Input value={config.splash} onChange={(v) => set("splash", v)} placeholder="./assets/splash.png" />
        </Field>
        <Field label="Splash Duration (ms)">
          <Input type="number" value={config.splashDuration} onChange={(v) => set("splashDuration", parseInt(v) || 2000)} placeholder="2000" />
        </Field>
      </Section>

      {/* Permissions */}
      <Section title="🔐 Permissions" defaultOpen={false}>
        <p className="text-xs text-gray-500 -mt-2">Only request permissions your app actually uses. Unnecessary permissions can get your app rejected from the Play Store.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ANDROID_PERMISSIONS.map((perm) => {
            const active = config.permissions.includes(perm.value);
            return (
              <button key={perm.value} onClick={() => togglePermission(perm.value)}
                className={`flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${active ? "border-indigo-500 bg-indigo-600/10" : "border-gray-800 bg-gray-900 hover:border-gray-700"}`}>
                <div className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-colors ${active ? "bg-indigo-600 border-indigo-500" : "border-gray-600"}`}>
                  {active && <span className="text-white text-xs font-bold">✓</span>}
                </div>
                <div><p className="text-sm font-medium text-white">{perm.label}</p><p className="text-xs text-gray-500">{perm.desc}</p></div>
              </button>
            );
          })}
        </div>
      </Section>

      {/* Plugins */}
      <Section title="🔌 Capacitor Plugins" defaultOpen={false}>
        <p className="text-xs text-gray-500 -mt-2">Add plugins that match the device features your app uses.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CAPACITOR_PLUGINS.map((plugin) => {
            const active = config.plugins.includes(plugin.value);
            return (
              <button key={plugin.value} onClick={() => togglePlugin(plugin.value)}
                className={`flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${active ? "border-indigo-500 bg-indigo-600/10" : "border-gray-800 bg-gray-900 hover:border-gray-700"}`}>
                <div className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-colors ${active ? "bg-indigo-600 border-indigo-500" : "border-gray-600"}`}>
                  {active && <span className="text-white text-xs font-bold">✓</span>}
                </div>
                <div><p className="text-sm font-medium text-white">{plugin.label}</p><p className="text-xs text-gray-500">{plugin.desc}</p></div>
              </button>
            );
          })}
        </div>
      </Section>

      {/* Network */}
      <Section title="🌐 Network" defaultOpen={false}>
        <label className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl cursor-pointer">
          <div><p className="text-sm font-medium text-white">Allow HTTP</p><p className="text-xs text-gray-500">Enable mixed HTTP/HTTPS content. Disable for production apps.</p></div>
          <button onClick={() => set("allowHttp", !config.allowHttp)}
            className={`relative inline-flex w-11 h-6 rounded-full transition-colors ${config.allowHttp ? "bg-indigo-600" : "bg-gray-700"}`}>
            <span className="inline-block w-5 h-5 bg-white rounded-full shadow mt-0.5 transition-transform" style={{ transform: config.allowHttp ? "translateX(22px)" : "translateX(2px)" }} />
          </button>
        </label>
        <Field label="Allow Navigation URLs" hint="External URLs your app can open e.g. https://api.mysite.com">
          <div className="flex gap-2">
            <input value={navInput} onChange={(e) => setNavInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNavUrl()}
              placeholder="https://api.mysite.com" className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" />
            <button onClick={addNavUrl} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded-lg transition-colors">Add</button>
          </div>
          {config.allowNavigation.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {config.allowNavigation.map((url) => (
                <span key={url} className="flex items-center gap-1 bg-gray-800 text-xs text-gray-300 px-2 py-1 rounded-full">
                  {url}
                  <button onClick={() => set("allowNavigation", config.allowNavigation.filter((u) => u !== url))} className="text-gray-500 hover:text-red-400 ml-1">×</button>
                </span>
              ))}
            </div>
          )}
        </Field>
      </Section>

      {/* Download */}
      <div className="pt-2">
        {!isValid && <p className="text-xs text-yellow-500 mb-3">⚠️ Fill in App Name, App ID, Version, and Version Code to download</p>}
        <button onClick={handleDownload} disabled={!isValid}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors">
          <Download className="w-5 h-5" />Download forgex.json
        </button>
        <p className="text-xs text-gray-600 text-center mt-2">Place this file in the root of your ZIP before uploading</p>
      </div>
    </div>
  );
}
