const SECTIONS = [
  ["The business need", "challenge"],
  ["The delivered work", "solution"],
  ["What the engagement demonstrates", "results"],
  ["Applying the approach to your organisation", "applying_approach"],
];

// Builds the single-editor document for a case study saved with separate fields.
export function composeLegacyHtml(record) {
  const parts = [`<h1>${record.title || ""}</h1>`];
  if (record.summary) parts.push(`<p>${record.summary}</p>`);
  if (record.body) parts.push(record.body);
  SECTIONS.forEach(([heading, key]) => {
    if (record[key]) parts.push(`<h2>${heading}</h2>${record[key]}`);
  });
  return parts.join("");
}

// Non-empty text lines of the document; handles both block elements and loose text split by <br>.
function textLines(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.body.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
  const lines = [];
  doc.body.childNodes.forEach((node) => {
    const text = (node.textContent || "").trim();
    if (!text) return;
    if (node.nodeType === 3) text.split("\n").forEach((l) => l.trim() && lines.push({ text: l.trim() }));
    else lines.push({ text: text.split("\n")[0].trim(), el: node, full: text });
  });
  return lines;
}

// The title is the first line of the document.
export function titleFromHtml(html = "") {
  const first = textLines(html)[0];
  return (first ? first.text : "").slice(0, 140);
}

// Text of the first line after the title, used as the card summary.
export function summaryFromHtml(html = "") {
  const lines = textLines(html);
  const next = lines[1];
  return (next ? next.full || next.text : "").trim().slice(0, 240);
}

// Removes the first block when it repeats the title (the page hero already shows it).
export function stripLeadingTitle(html = "", title = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const first = [...doc.body.children].find((el) => el.textContent.trim());
  if (first && first.textContent.trim() === (title || "").trim()) first.remove();
  return doc.body.innerHTML;
}