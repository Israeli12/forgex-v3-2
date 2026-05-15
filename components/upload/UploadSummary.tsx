import { FileArchive, Code, HardDrive } from "lucide-react";
import { formatBytes } from "@/lib/utils/format";
const frameworkLabel: Record<string, string> = { flutter: "Flutter", react_native: "React Native", cordova: "Cordova", ionic: "Ionic", capacitor: "Capacitor" };
interface Props { fileName: string; fileSize: number; detectedFramework?: string; }
export default function UploadSummary({ fileName, fileSize, detectedFramework }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3">
      <p className="text-sm font-medium text-white">Upload Summary</p>
      <div className="space-y-2">
        <div className="flex items-center gap-3"><FileArchive className="w-4 h-4 text-gray-500" /><p className="text-sm text-gray-300 truncate">{fileName}</p></div>
        <div className="flex items-center gap-3"><HardDrive className="w-4 h-4 text-gray-500" /><p className="text-sm text-gray-300">{formatBytes(fileSize)}</p></div>
        {detectedFramework && <div className="flex items-center gap-3"><Code className="w-4 h-4 text-indigo-400" /><p className="text-sm text-indigo-400">{frameworkLabel[detectedFramework] || detectedFramework} detected</p></div>}
      </div>
    </div>
  );
}
