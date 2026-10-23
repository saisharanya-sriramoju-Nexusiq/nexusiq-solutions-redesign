import { jsPDF } from "jspdf";

const safeName = (title) => (title || "document").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 80) || "document";

function save(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Flattens HTML into [{ tag, text }] blocks (headings, paragraphs, list items).
function toBlocks(html = "") {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const blocks = [];
  doc.body.querySelectorAll("h1,h2,h3,h4,p,li").forEach((el) => {
    const text = el.textContent.trim();
    if (text) blocks.push({ tag: el.tagName.toLowerCase(), text });
  });
  return blocks;
}

export function downloadWord(title, html) {
  const body = `<h1>${title}</h1>${html}`;
  const doc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${title}</title></head><body style="font-family:Arial,sans-serif">${body}</body></html>`;
  save(new Blob(["\ufeff", doc], { type: "application/msword" }), `${safeName(title)}.doc`);
}

export function downloadPdf(title, html) {
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 50;
  const width = pdf.internal.pageSize.getWidth() - margin * 2;
  const bottom = pdf.internal.pageSize.getHeight() - margin;
  let y = margin;
  const sizes = { h1: 20, h2: 16, h3: 13, h4: 12, p: 11, li: 11 };

  const write = (tag, text) => {
    const size = sizes[tag] || 11;
    const heading = tag.startsWith("h");
    pdf.setFont("helvetica", heading ? "bold" : "normal");
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(tag === "li" ? `• ${text}` : text, width);
    if (heading) y += 8;
    lines.forEach((line) => {
      if (y + size > bottom) {
        pdf.addPage();
        y = margin;
      }
      pdf.text(line, margin, y + size);
      y += size * 1.4;
    });
    y += heading ? 4 : 8;
  };

  write("h1", title);
  toBlocks(html).forEach((b) => write(b.tag, b.text));
  pdf.save(`${safeName(title)}.pdf`);
}