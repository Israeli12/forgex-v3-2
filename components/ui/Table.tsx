export function Table({ children }: { children: React.ReactNode }) { return <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden"><table className="w-full">{children}</table></div>; }
export function TableHead({ children }: { children: React.ReactNode }) { return <thead><tr className="border-b border-gray-800 text-xs text-gray-500 uppercase tracking-wide">{children}</tr></thead>; }
export function TableBody({ children }: { children: React.ReactNode }) { return <tbody className="divide-y divide-gray-800">{children}</tbody>; }
export function TableRow({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) { return <tr className={`${onClick ? "cursor-pointer hover:bg-gray-800/50" : ""} transition-colors`} onClick={onClick}>{children}</tr>; }
export function TableCell({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <td className={`px-4 py-3 text-sm text-gray-300 ${className}`}>{children}</td>; }
export function TableHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <th className={`px-4 py-3 text-left ${className}`}>{children}</th>; }
