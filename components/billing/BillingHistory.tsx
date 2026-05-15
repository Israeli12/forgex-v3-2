import { formatDate } from "@/lib/utils/format";
import { Download } from "lucide-react";
interface Invoice { id: string; amount: number; status: string; created: number; invoice_pdf?: string; }
export default function BillingHistory({ invoices }: { invoices: Invoice[] }) {
  if (!invoices || invoices.length === 0) return <div className="text-center py-10 text-gray-500 text-sm">No invoices yet.</div>;
  return (
    <div className="divide-y divide-gray-800">
      {invoices.map((inv) => (
        <div key={inv.id} className="flex items-center justify-between py-3 px-1">
          <div><p className="text-sm text-white">${(inv.amount / 100).toFixed(2)}</p><p className="text-xs text-gray-500">{formatDate(new Date(inv.created * 1000).toISOString())}</p></div>
          <div className="flex items-center gap-3">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${inv.status === "paid" ? "bg-green-500/10 text-green-400" : "bg-gray-700 text-gray-400"}`}>{inv.status}</span>
            {inv.invoice_pdf && <a href={inv.invoice_pdf} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Download className="w-4 h-4" /></a>}
          </div>
        </div>
      ))}
    </div>
  );
}
