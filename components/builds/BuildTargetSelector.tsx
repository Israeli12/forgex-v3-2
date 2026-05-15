"use client";
import { BUILD_TYPES } from "@/lib/utils/constants";
interface Props { value: string; onChange: (val: string) => void; }
export default function BuildTargetSelector({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {BUILD_TYPES.map((type) => (
        <button key={type.value} onClick={() => onChange(type.value)}
          className={`flex flex-col gap-1 p-4 rounded-xl border text-left transition-all ${value === type.value ? "border-indigo-500 bg-indigo-600/10" : "border-gray-700 bg-gray-800 hover:border-gray-600"}`}>
          <span className="text-sm font-bold text-white">{type.label}</span>
          <span className="text-xs text-gray-500">{type.desc}</span>
        </button>
      ))}
    </div>
  );
}
