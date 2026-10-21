import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { slugify } from "@/lib/slug";
import { insightCategories } from "@/data/content/insights";
import RichTextField from "./RichTextField";
import CoverImageField from "./CoverImageField";
import { composeLegacyHtml, titleFromHtml, summaryFromHtml } from "./caseStudyContent";

const today = () => new Date().toISOString().slice(0, 10);

function Field({ f, value, onChange, form }) {
  switch (f.type) {
    case "rich":
      return <RichTextField value={value} onChange={onChange} />;
    case "image":
      return <CoverImageField value={value} onChange={onChange} />;
    case "textarea":
      return <Textarea rows={f.rows || 3} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
    case "date":
      return <Input type="date" className="max-w-[220px]" value={value || ""} onChange={(e) => onChange(e.target.value)} />;
    case "category":
      return (
        <select
          className="block h-10 w-full max-w-sm rounded-md border border-input bg-background px-3 text-sm"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select a category</option>
          {insightCategories.filter((c) => c.slug !== "all").map((c) => (
            <option key={c.slug} value={c.label}>{c.label}</option>
          ))}
        </select>
      );
    default:
      return <Input value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  }
}

export default function ContentForm({ config, record, onDone }) {
  const [form, setForm] = useState(() => {
    const base = { status: "Draft", ...(record || {}) };
    if (config.singleEditor && record && !record.content) base.content = composeLegacyHtml(record);
    return base;
  });
  const [slugEdited, setSlugEdited] = useState(!!record?.slug);
  const [saving, setSaving] = useState(null);
  const { toast } = useToast();
  const Entity = base44.entities[config.entity];

  const set = (name, value) => setForm((p) => ({ ...p, [name]: value }));

  const setTitle = (v) =>
    setForm((p) => ({ ...p, title: v, ...(slugEdited ? {} : { slug: slugify(v) }) }));

  const save = async (status) => {
    const title = config.singleEditor ? titleFromHtml(form.content) : form.title;
    if (!title?.trim()) {
      toast({ title: config.singleEditor ? "Write the case study first. Its first line becomes the title." : "Title is required", variant: "destructive" });
      return;
    }
    const slug = slugify(form.slug || title);
    if (!slug) {
      toast({ title: "Please enter a valid URL slug", variant: "destructive" });
      return;
    }
    setSaving(status);
    try {
      const clash = await Entity.filter({ slug }, { limit: 5 });
      if (clash.items.some((r) => r.id !== record?.id)) {
        toast({ title: "That URL slug is already used", description: "Change the slug and try again.", variant: "destructive" });
        setSaving(null);
        return;
      }
      const { id, created_date, updated_date, created_by_id, created_by, ...rest } = form;
      const data = {
        ...rest,
        title,
        slug,
        status,
        ...(config.entity === "Insight" ? {
          summary: summaryFromHtml(form.content),
          cover_image: new DOMParser().parseFromString(form.content || "", "text/html").querySelector("img")?.getAttribute("src") || rest.cover_image || "",
        } : {}),
        published_date: status === "Published" ? rest.published_date || today() : rest.published_date,
      };
      if (record) await Entity.update(record.id, data);
      else await Entity.create(data);
      toast({ title: status === "Published" ? "Published" : "Saved as draft" });
      onDone(true);
    } catch (err) {
      toast({ title: "Could not save", description: err?.message || "Please try again.", variant: "destructive" });
      setSaving(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => onDone(false)}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to list
        </Button>
        <h2 className="text-lg font-semibold">{record ? `Edit ${config.singular}` : `New ${config.singular}`}</h2>
      </div>

      <div className="space-y-5 rounded-lg border bg-white p-4 sm:p-6">
        {config.fields.map((f) => (
          <div key={f.name} className="space-y-1.5">
            <Label>{f.label}{f.required && " *"}</Label>
            {f.type === "slug" ? (
              <Input
                value={form.slug || ""}
                onChange={(e) => { setSlugEdited(true); set("slug", e.target.value); }}
              />
            ) : f.name === "title" ? (
              <Input value={form.title || ""} onChange={(e) => setTitle(e.target.value)} />
            ) : (
              <Field f={f} value={form[f.name]} onChange={(v) => set(f.name, v)} form={form} />
            )}
            {f.hint && <p className="text-xs text-muted-foreground">{f.hint}</p>}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline" disabled={!!saving} onClick={() => save("Draft")}>
          {saving === "Draft" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save as Draft
        </Button>
        <Button disabled={!!saving} onClick={() => save("Published")}>
          {saving === "Published" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Publish
        </Button>
      </div>
    </div>
  );
}