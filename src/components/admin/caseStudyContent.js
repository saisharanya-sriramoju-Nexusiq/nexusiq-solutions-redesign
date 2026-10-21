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

// The title is the first line of the document.
export function titleFromHtml(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const first = [...doc.body.children].find((el) => el.textContent.trim());
  return (first ? first.textContent : "").trim().slice(0, 140);
}

// Text of the first block after the title, used as the card summary.
export function summaryFromHtml(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const blocks = [...doc.body.children].filter((el) => el.textContent.trim());
  const next = blocks.slice(1).find((el) => /^(P|DIV)$/.test(el.tagName)) || blocks[1];
  return (next ? next.textContent : "").trim().slice(0, 240);
}

// Removes the first block when it repeats the title (the page hero already shows it).
export function stripLeadingTitle(html = "", title = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const first = [...doc.body.children].find((el) => el.textContent.trim());
  if (first && first.textContent.trim() === (title || "").trim()) first.remove();
  return doc.body.innerHTML;
}