"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
interface DropdownItem { label: string; value: string; icon?: React.ReactNode; }
interface DropdownProps { items: DropdownItem[]; value?: string; onChange: (value: string) => void; placeholder?: string; }
export default function Dropdown({ items, value, onChange, placeholder = "Select..." }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = items.find((i) => i.value === value);
  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white hover:border-gray-600 transition-colors">
        <span className={selected ? "text-white" : "text-gray-500"}>{selected?.label || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
          {items.map((item) => (
            <button key={item.value} onClick={() => { onChange(item.value); setOpen(false); }} className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-700 transition-colors text-left ${item.value === value ? "text-indigo-400" : "text-gray-300"}`}>
              {item.icon}{item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
