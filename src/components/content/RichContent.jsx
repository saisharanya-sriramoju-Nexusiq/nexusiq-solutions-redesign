import { sanitizeHtml } from "@/lib/sanitizeHtml";

export default function RichContent({ html }) {
  if (!html) return null;
  return (
    <div
      className="mt-3 text-sm md:text-base leading-relaxed text-nexus-subtext [&_a]:text-nexus-blue [&_a]:underline [&_h2]:mt-4 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-nexus-navy [&_h3]:mt-3 [&_h3]:font-semibold [&_h3]:text-nexus-navy [&_img]:my-3 [&_img]:rounded-lg [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-nexus-cyan [&_blockquote]:pl-4"
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
    />
  );
}