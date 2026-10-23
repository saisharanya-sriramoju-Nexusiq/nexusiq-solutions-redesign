// Minutes to read an HTML document (about 200 words per minute); 0 when empty.
export function readingTime(html = "") {
  const text = new DOMParser().parseFromString(html || "", "text/html").body.textContent || "";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return words ? Math.max(1, Math.round(words / 200)) : 0;
}