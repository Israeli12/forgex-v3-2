import AdmZip from "adm-zip";
export function extractZip(buffer: Buffer): { name: string; content: string }[] {
  const zip = new AdmZip(buffer);
  return zip.getEntries()
    .filter((e) => !e.isDirectory && !e.entryName.includes("node_modules") && !e.entryName.includes(".git"))
    .map((e) => ({ name: e.entryName, content: e.getData().toString("utf8") }));
}
