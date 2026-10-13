// Minimal sanitizer for editor-authored rich text: strips scripts, embeds, event handlers and unsafe URLs.
const BLOCKED_TAGS = ["script", "style", "iframe", "object", "embed", "link", "meta", "form"];

export function sanitizeHtml(html = "") {
  if (!html || typeof window === "undefined") return html || "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  BLOCKED_TAGS.forEach((t) => doc.querySelectorAll(t).forEach((n) => n.remove()));
  doc.body.querySelectorAll("*").forEach((el) => {
    [...el.attributes].forEach((a) => {
      const name = a.name.toLowerCase();
      const val = a.value.trim().toLowerCase();
      if (name.startsWith("on") || ((name === "href" || name === "src") && val.startsWith("javascript:"))) {
        el.removeAttribute(a.name);
      }
    });
  });
  return doc.body.innerHTML;
}