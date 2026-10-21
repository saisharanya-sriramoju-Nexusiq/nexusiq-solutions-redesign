// Converts editor HTML to plain text (used where a summary is shown as a single line of text).
export function stripHtml(html = "") {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").trim();
}