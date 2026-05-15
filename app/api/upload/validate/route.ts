import { NextResponse } from "next/server";

function detectFramework(files: string[], deps: Record<string, any>) {
  const signals: string[] = [];
  const hasForgeXConfig = files.some((f) => f === "forgex.json" || f.endsWith("/forgex.json"));
  if (hasForgeXConfig) signals.push("forgex.json found");

  if (files.some((f) => f.endsWith("pubspec.yaml"))) return { framework: "flutter", confidence: "high", signals: [...signals, "pubspec.yaml found"], hasForgeXConfig };
  if (files.some((f) => f.endsWith("ionic.config.json")) || deps["@ionic/angular"]) return { framework: "ionic", confidence: "high", signals: [...signals, "Ionic detected"], hasForgeXConfig };
  if (files.some((f) => f.endsWith("capacitor.config.ts") || f.endsWith("capacitor.config.json"))) return { framework: "capacitor", confidence: "high", signals: [...signals, "Capacitor config found"], hasForgeXConfig };
  if (deps["react-native"] || files.some((f) => f.endsWith("metro.config.js"))) return { framework: "react_native", confidence: "high", signals: [...signals, "React Native detected"], hasForgeXConfig };
  if (files.some((f) => f === "index.html" || f.endsWith("/index.html"))) return { framework: "html", confidence: hasForgeXConfig ? "high" : "medium", signals: [...signals, "index.html found"], hasForgeXConfig };
  return { framework: "unknown", confidence: "low", signals: ["Could not detect framework"], hasForgeXConfig };
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ valid: false, errors: ["No file provided"], warnings: [] });
  if (file.size > 100 * 1024 * 1024) return NextResponse.json({ valid: false, errors: ["File exceeds 100MB limit"], warnings: [] });
  if (!file.name.endsWith(".zip")) return NextResponse.json({ valid: false, errors: ["Only .zip files accepted"], warnings: [] });

  const errors: string[] = [];
  const warnings: string[] = [];

  try {
    const JSZip = (await import("jszip")).default;
    const buffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const files = Object.keys(zip.files);
    const lower = files.map((f) => f.toLowerCase());

    if (!lower.some((f) => f === "index.html" || f.endsWith("/index.html"))) {
      errors.push("index.html not found. Your ZIP must include an index.html at the root.");
    }

    const forgexKey = files.find((f) => f === "forgex.json" || f.endsWith("/forgex.json"));
    if (!forgexKey) {
      errors.push("forgex.json not found. Use the config form to generate one, then add it to your ZIP.");
    } else {
      try {
        const cfg = JSON.parse(await zip.files[forgexKey].async("text"));
        if (!cfg.appId) errors.push("forgex.json: appId is required (e.g. com.yourname.appname)");
        if (!cfg.appName) errors.push("forgex.json: appName is required");
        if (!cfg.version) errors.push("forgex.json: version is required");
        if (!cfg.versionCode) errors.push("forgex.json: versionCode is required (integer)");
        if (cfg.appId && !/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(cfg.appId)) errors.push("forgex.json: appId must be reverse domain format e.g. com.yourname.app");
        if (!cfg.icon) warnings.push("No icon specified in forgex.json — a default will be used.");
        if (!cfg.splash) warnings.push("No splash screen specified — a default will be used.");
      } catch { errors.push("forgex.json has invalid JSON. Check for syntax errors."); }
    }

    if (file.size > 50 * 1024 * 1024) warnings.push("ZIP is over 50MB. Consider optimizing assets for faster builds.");

    let deps: Record<string, any> = {};
    const pkgKey = files.find((f) => f === "package.json");
    if (pkgKey) { try { const p = JSON.parse(await zip.files[pkgKey].async("text")); deps = { ...p.dependencies, ...p.devDependencies }; } catch {} }

    const detection = detectFramework(lower, deps);
    return NextResponse.json({ valid: errors.length === 0, errors, warnings, detection });
  } catch (err: any) {
    return NextResponse.json({ valid: false, errors: ["Failed to read ZIP: " + err.message], warnings: [] });
  }
}
