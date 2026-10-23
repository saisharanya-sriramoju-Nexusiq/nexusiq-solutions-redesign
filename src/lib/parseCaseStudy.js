// Splits a case study document into its headed sections.
// Each section: { heading, html, items } where items are list entries or sentences.
export function parseCaseStudy(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const sections = [];
  let cur = null;
  [...doc.body.children].forEach((el) => {
    const tag = el.tagName;
    if (tag === "H1") return;
    if (tag === "H2" || tag === "H3") {
      cur = { heading: el.textContent.trim(), html: "", items: [] };
      sections.push(cur);
      return;
    }
    if (!cur) return;
    cur.html += el.outerHTML;
    if (tag === "UL" || tag === "OL") {
      el.querySelectorAll("li").forEach((li) => cur.items.push(li.textContent.trim()));
    } else {
      (el.textContent || "")
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => cur.items.push(s));
    }
  });
  return sections.filter((s) => s.items.length);
}