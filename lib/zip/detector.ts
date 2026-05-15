import JSZip from "jszip";

export type DetectedFramework = "flutter" | "react_native" | "ionic" | "capacitor" | "cordova" | "html" | "unknown";

export interface DetectionResult {
  framework: DetectedFramework;
  confidence: "high" | "medium" | "low";
  signals: string[];
  hasForgeXConfig: boolean;
  forgexConfig?: Record<string, any>;
}

export async function detectFrameworkFromZip(buffer: ArrayBuffer): Promise<DetectionResult> {
  const zip = await JSZip.loadAsync(buffer);
  const files = Object.keys(zip.files).map((f) => f.toLowerCase());
  const signals: string[] = [];
  let framework: DetectedFramework = "unknown";
  let confidence: "high" | "medium" | "low" = "low";

  // Check for forgex.json first
  const forgexFile = zip.files["forgex.json"] || zip.files[files.find((f) => f.endsWith("forgex.json")) || ""];
  let forgexConfig: Record<string, any> | undefined;
  let hasForgeXConfig = false;
  if (forgexFile) {
    try {
      forgexConfig = JSON.parse(await forgexFile.async("text"));
      hasForgeXConfig = true;
      signals.push("forgex.json found");
    } catch {}
  }

  // Flutter
  if (files.some((f) => f.endsWith("pubspec.yaml"))) {
    framework = "flutter"; confidence = "high"; signals.push("pubspec.yaml detected");
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  // Read package.json if present
  let pkgJson: Record<string, any> = {};
  const pkgFile = zip.files["package.json"] || zip.files[files.find((f) => f === "package.json") || ""];
  if (pkgFile) {
    try { pkgJson = JSON.parse(await pkgFile.async("text")); } catch {}
  }
  const deps = { ...pkgJson.dependencies, ...pkgJson.devDependencies };

  // Ionic
  if (files.some((f) => f.endsWith("ionic.config.json")) || deps["@ionic/angular"] || deps["@ionic/react"]) {
    framework = "ionic"; confidence = "high"; signals.push("Ionic config/deps detected");
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  // Capacitor (explicit)
  if (files.some((f) => f.endsWith("capacitor.config.ts") || f.endsWith("capacitor.config.json"))) {
    framework = "capacitor"; confidence = "high"; signals.push("capacitor.config found");
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  // Cordova
  if (files.some((f) => f.endsWith("config.xml")) && deps["cordova"]) {
    framework = "cordova"; confidence = "high"; signals.push("Cordova config.xml + dep detected");
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  // React Native
  if (deps["react-native"] || files.some((f) => f.endsWith("metro.config.js"))) {
    framework = "react_native"; confidence = "high"; signals.push("react-native dependency detected");
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  // HTML/CSS/JS — no framework signals, but has index.html
  const hasIndexHtml = files.some((f) => f === "index.html" || f.endsWith("/index.html"));
  if (hasIndexHtml) {
    framework = "html";
    confidence = Object.keys(deps).length === 0 ? "high" : "medium";
    signals.push("index.html found");
    if (hasForgeXConfig) { confidence = "high"; signals.push("forgex.json confirms HTML app"); }
    return { framework, confidence, signals, hasForgeXConfig, forgexConfig };
  }

  return { framework: "unknown", confidence: "low", signals: ["Could not detect framework"], hasForgeXConfig, forgexConfig };
}

export async function validateHtmlZip(buffer: ArrayBuffer): Promise<{ valid: boolean; errors: string[]; warnings: string[] }> {
  const zip = await JSZip.loadAsync(buffer);
  const files = Object.keys(zip.files);
  const errors: string[] = [];
  const warnings: string[] = [];

  // Must have index.html
  const hasIndex = files.some((f) => f === "index.html" || f.endsWith("/index.html"));
  if (!hasIndex) errors.push("index.html not found. Your ZIP must contain an index.html at the root.");

  // Must have forgex.json
  const forgexFile = zip.files["forgex.json"];
  if (!forgexFile) {
    errors.push("forgex.json not found. Download the template from the dashboard and fill it in.");
  } else {
    try {
      const config = JSON.parse(await forgexFile.async("text"));
      if (!config.appId) errors.push("forgex.json: appId is required (e.g. com.yourname.appname)");
      if (!config.appName) errors.push("forgex.json: appName is required");
      if (!config.version) errors.push("forgex.json: version is required (e.g. 1.0.0)");
      if (!config.versionCode) errors.push("forgex.json: versionCode is required (integer)");
      if (config.appId && !/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(config.appId)) {
        errors.push("forgex.json: appId must be in reverse domain format e.g. com.yourname.app");
      }
      if (!config.icon) warnings.push("No icon specified in forgex.json. A default icon will be used.");
      if (!config.splash) warnings.push("No splash screen specified. A default splash will be used.");
    } catch {
      errors.push("forgex.json is not valid JSON. Check for syntax errors.");
    }
  }

  // Warn about large files
  let totalSize = 0;
  for (const file of Object.values(zip.files)) {
    const content = await file.async("arraybuffer");
    totalSize += content.byteLength;
  }
  if (totalSize > 50 * 1024 * 1024) warnings.push("ZIP is over 50MB. Consider optimizing assets for faster builds.");

  return { valid: errors.length === 0, errors, warnings };
}
