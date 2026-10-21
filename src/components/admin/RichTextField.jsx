import NexEditorField from "@/components/ui/NexEditorField";

export default function RichTextField({ value, onChange }) {
  return <NexEditorField value={value || ""} onChange={onChange} />;
}