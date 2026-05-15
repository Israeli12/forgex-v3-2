"use client";
import { useState } from "react";
interface TooltipProps { content: string; children: React.ReactNode; }
export default function Tooltip({ content, children }: TooltipProps) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-700 text-white text-xs rounded-lg whitespace-nowrap z-50">{content}</div>}
    </div>
  );
}
