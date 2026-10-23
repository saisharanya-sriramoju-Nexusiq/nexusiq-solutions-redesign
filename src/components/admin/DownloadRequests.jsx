import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

function exportCsv(rows) {
  const head = ["Date", "Name", "Email", "Type", "Title", "Format"];
  const lines = rows.map((r) =>
    [r.created_date?.slice(0, 10), r.name, r.email, r.content_type, r.content_title, r.format].map(csvCell).join(",")
  );
  const blob = new Blob(["\ufeff" + [head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "download-requests.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function DownloadRequests() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-download-leads"],
    queryFn: () => base44.entities.DownloadLead.list("-created_date", 1000),
  });
  const rows = Array.isArray(data) ? data : data?.items || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{rows.length} request{rows.length === 1 ? "" : "s"}</p>
        <Button onClick={() => exportCsv(rows)} disabled={!rows.length}>
          <Download className="mr-2 h-4 w-4" /> Export CSV
        </Button>
      </div>
      {isLoading && <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" /></div>}
      {error && <p className="text-sm text-destructive">Could not load download requests.</p>}
      {!isLoading && !error && rows.length === 0 && (
        <p className="rounded-lg border bg-white p-8 text-center text-sm text-muted-foreground">No download requests yet.</p>
      )}
      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-lg border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-xs uppercase text-muted-foreground">
              <tr>{["Date", "Name", "Email", "Type", "Title", "Format"].map((h) => <th key={h} className="px-4 py-2">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap px-4 py-2">{r.created_date?.slice(0, 10)}</td>
                  <td className="px-4 py-2">{r.name}</td>
                  <td className="px-4 py-2">{r.email}</td>
                  <td className="whitespace-nowrap px-4 py-2">{r.content_type}</td>
                  <td className="px-4 py-2">{r.content_title}</td>
                  <td className="px-4 py-2">{r.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}