import AdmZip from "adm-zip";
export type DetectedFramework = "flutter" | "react_native" | "cordova" | "ionic" | "capacitor" | "unknown";
export function detectFramework(zipBuffer: Buffer): DetectedFramework {
  try {
    const zip = new AdmZip(zipBuffer);
    const entries = zip.getEntries().map((e) => e.entryName.toLowerCase());
    const has = (file: string) => entries.some((e) => e.endsWith(file) || e.includes(`/${file}`));
    if (has("pubspec.yaml")) return "flutter";
    if (has("capacitor.config.json") || has("capacitor.config.ts")) return "capacitor";
    if (has("ionic.config.json")) return "ionic";
    if (has("config.xml")) return "cordova";
    if (has("package.json")) {
      const pkgEntry = zip.getEntries().find((e) => e.entryName.endsWith("package.json") && !e.entryName.includes("node_modules"));
      if (pkgEntry) {
        const content = pkgEntry.getData().toString("utf8");
        if (content.includes("react-native")) return "react_native";
        if (content.includes("@ionic")) return "ionic";
        if (content.includes("@capacitor")) return "capacitor";
      }
    }
    return "unknown";
  } catch { return "unknown"; }
}
