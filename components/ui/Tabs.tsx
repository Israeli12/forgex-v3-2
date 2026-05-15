"use client";
import { useState } from "react";
interface Tab { label: string; value: string; }
interface TabsProps { tabs: Tab[]; defaultValue?: string; onChange?: (value: string) => void; }
export default function Tabs({ tabs, defaultValue, onChange }: TabsProps) {
  const [active, setActive] = useState(defaultValue || tabs[0]?.value);
  const handleChange = (value: string) => { setActive(value); onChange?.(value); };
  return (
    <div className="flex gap-1 bg-gray-800 p-1 rounded-lg">
      {tabs.map((tab) => (
        <button key={tab.value} onClick={() => handleChange(tab.value)} className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${active === tab.value ? "bg-gray-700 text-white" : "text-gray-400 hover:text-white"}`}>{tab.label}</button>
      ))}
    </div>
  );
}
