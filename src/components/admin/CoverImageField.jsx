import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Loader2, Upload, X } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function CoverImageField({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(file_url);
    } catch (err) {
      toast({ title: "Image upload failed", description: err?.message || "Please try again.", variant: "destructive" });
    }
    setUploading(false);
  };

  return (
    <div className="space-y-3">
      {value && (
        <div className="relative w-full max-w-sm overflow-hidden rounded-lg border">
          <img src={value} alt="Cover preview" className="aspect-video w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 rounded-full bg-white/90 p-1 shadow"
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      <Button type="button" variant="outline" disabled={uploading} asChild>
        <label className="cursor-pointer">
          {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
          {value ? "Replace image" : "Upload image"}
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </label>
      </Button>
    </div>
  );
}