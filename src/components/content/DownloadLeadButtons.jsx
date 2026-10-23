import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { downloadPdf, downloadWord } from "@/lib/documentExport";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Download PDF / Word buttons; asks for name + email, stores them, then downloads.
export default function DownloadLeadButtons({ contentType, title, slug, html }) {
  const [format, setFormat] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const close = () => {
    setFormat(null);
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!EMAIL_RE.test(email.trim())) return setError("Please enter a valid email address.");
    setSaving(true);
    setError("");
    try {
      await base44.entities.DownloadLead.create({
        name: name.trim(),
        email: email.trim(),
        content_type: contentType,
        content_title: title,
        content_slug: slug || "",
        format: format === "pdf" ? "PDF" : "Word",
      });
      if (format === "pdf") downloadPdf(title, html);
      else downloadWord(title, html);
      close();
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={() => setFormat("pdf")} className="inline-flex items-center gap-2 text-sm font-medium text-nexus-blue transition-colors hover:text-nexus-navy">
          <Download className="h-4 w-4" /> PDF
        </button>
        <button type="button" onClick={() => setFormat("word")} className="inline-flex items-center gap-2 text-sm font-medium text-nexus-blue transition-colors hover:text-nexus-navy">
          <Download className="h-4 w-4" /> Word
        </button>
      </div>

      <Dialog open={!!format} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enter your details to download</DialogTitle>
            <DialogDescription>We will send the {format === "pdf" ? "PDF" : "Word"} file straight to your device.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dl-name">Name</Label>
              <Input id="dl-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dl-email">Email</Label>
              <Input id="dl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />} Submit
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}