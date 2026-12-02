import { useCallback, useEffect, useState } from "react";

const KEY = "nexusiq-palette";

// Light-theme colour palettes, derived from the NexusIQ logo (navy #001358, cyan #00B3F4).
// `swatch` = [background, ink, accent] for the picker dots.
export const PALETTES = [
  { id: "paper", label: "Paper (original)", swatch: ["#F6F3ED", "#14110F", "#F26A1B"] },
  { id: "logo-navy-cyan", label: "Logo Navy & Cyan", swatch: ["#E4ECF7", "#001358", "#00B3F4"] },
  { id: "logo-sky", label: "Logo Sky", swatch: ["#DAEBFA", "#001358", "#00A9EE"] },
  { id: "logo-crisp", label: "Logo Crisp White", swatch: ["#F1F5FA", "#001358", "#00B3F4"] },
  { id: "mocha-champagne", label: "Mocha & Champagne", swatch: ["#F3E9D4", "#3E2C22", "#B8500A"] },
  { id: "latte-mocha", label: "Latte Mocha", swatch: ["#EBDCC6", "#4A3226", "#C2570C"] },
  { id: "burnt-amber", label: "Burnt Amber", swatch: ["#FBEBD2", "#4A2A12", "#BF4D00"] },
];

const read = () =>
  (typeof document !== "undefined" && document.documentElement.getAttribute("data-palette")) || "paper";

// Palette id stored in localStorage; "paper" removes the attribute so the original :root tokens apply.
export default function usePalette() {
  const [palette, setPalette] = useState(read);

  useEffect(() => {
    const sync = () => setPalette(read());
    window.addEventListener("nexusiq-palette", sync);
    return () => window.removeEventListener("nexusiq-palette", sync);
  }, []);

  const choose = useCallback((id) => {
    const el = document.documentElement;
    if (id === "paper") el.removeAttribute("data-palette");
    else el.setAttribute("data-palette", id);
    try { localStorage.setItem(KEY, id); } catch (e) { /* ignore */ }
    window.dispatchEvent(new Event("nexusiq-palette"));
  }, []);

  return { palette, choose };
}
