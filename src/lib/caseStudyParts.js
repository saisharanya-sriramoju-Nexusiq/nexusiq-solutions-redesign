// Splits a case study document (HTML with H2 headings) into its named sections.
const KEYS = {
  "the business need": "need",
  "the delivered work": "work",
  "what the engagement demonstrates": "outcome",
  "applying the approach to your organisation": "apply",
};

export function splitCaseStudy(study) {
  const parts = { need: "", work: "", outcome: "", apply: "" };
  if (!study.content) {
    parts.need = study.challenge || "";
    parts.work = study.solution || "";
    parts.outcome = study.results || "";
    parts.apply = study.applying_approach || "";
    return parts;
  }
  const doc = new DOMParser().parseFromString(study.content, "text/html");
  let current = null;
  [...doc.body.children].forEach((el) => {
    if (el.tagName === "H2") {
      current = KEYS[el.textContent.trim().toLowerCase()] || null;
      return;
    }
    if (current) parts[current] += el.outerHTML;
  });
  return parts;
}

// Plain-text sentences of an HTML fragment.
export function sentences(html = "") {
  const text = new DOMParser().parseFromString(html, "text/html").body.textContent || "";
  return text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
}