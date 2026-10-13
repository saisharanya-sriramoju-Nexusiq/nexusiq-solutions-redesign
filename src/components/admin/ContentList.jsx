import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function ContentList({ config, onAdd, onEdit }) {
  const Entity = base44.entities[config.entity];
  const qc = useQueryClient();
  const { toast } = useToast();
  const [toDelete, setToDelete] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-content", config.entity],
    queryFn: () => Entity.list("-created_date", 200),
  });
  const items = Array.isArray(data) ? data : data?.items || [];

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin-content", config.entity] });
    qc.invalidateQueries({ queryKey: ["public-content", config.entity] });
  };

  const togglePublish = async (r) => {
    const publish = r.status !== "Published";
    try {
      await Entity.update(r.id, {
        status: publish ? "Published" : "Draft",
        ...(publish && !r.published_date ? { published_date: new Date().toISOString().slice(0, 10) } : {}),
      });
      toast({ title: publish ? "Published" : "Unpublished" });
      refresh();
    } catch (err) {
      toast({ title: "Could not update status", description: err?.message, variant: "destructive" });
    }
  };

  const confirmDelete = async () => {
    try {
      await Entity.delete(toDelete.id);
      toast({ title: "Deleted" });
      refresh();
    } catch (err) {
      toast({ title: "Could not delete", description: err?.message, variant: "destructive" });
    }
    setToDelete(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={onAdd}><Plus className="mr-2 h-4 w-4" /> Add New</Button>
      </div>

      {isLoading && <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin" /></div>}
      {error && <p className="text-sm text-destructive">Could not load entries.</p>}
      {!isLoading && !error && items.length === 0 && (
        <p className="rounded-lg border bg-white p-8 text-center text-sm text-muted-foreground">
          No entries yet. Click “Add New” to create one.
        </p>
      )}

      {items.length > 0 && (
        <div className="divide-y rounded-lg border bg-white">
          <div className="hidden grid-cols-[1fr_110px_120px_auto] gap-4 px-4 py-2 text-xs font-semibold uppercase text-muted-foreground md:grid">
            <span>Title</span><span>Status</span><span>Date</span><span className="w-[148px] text-right">Actions</span>
          </div>
          {items.map((r) => (
            <div key={r.id} className="flex flex-col gap-3 px-4 py-3 md:grid md:grid-cols-[1fr_110px_120px_auto] md:items-center md:gap-4">
              <span className="font-medium break-words">{r.title}</span>
              <span>
                <Badge variant={r.status === "Published" ? "default" : "secondary"}>{r.status || "Draft"}</Badge>
              </span>
              <span className="text-sm text-muted-foreground">{r.published_date || "—"}</span>
              <div className="flex gap-1 md:justify-end">
                <Button size="icon" variant="ghost" title="Edit" onClick={() => onEdit(r)}><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" title={r.status === "Published" ? "Unpublish" : "Publish"} onClick={() => togglePublish(r)}>
                  {r.status === "Published" ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button size="icon" variant="ghost" title="Delete" onClick={() => setToDelete(r)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this {config.singular}?</AlertDialogTitle>
            <AlertDialogDescription>“{toDelete?.title}” will be permanently removed. This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}