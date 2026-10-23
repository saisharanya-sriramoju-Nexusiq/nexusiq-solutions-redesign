import { useCallback, useEffect, useState } from "react";

const KEY = "nexusiq-theme";

const read = () => (typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light");

// Light/dark theme stored in localStorage; "dark" adds the .dark class on <html>.
export default function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const sync = () => setTheme(read());
    window.addEventListener("nexusiq-theme", sync);
    return () => window.removeEventListener("nexusiq-theme", sync);
  }, []);

  const toggle = useCallback(() => {
    const next = read() === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem(KEY, next);
    window.dispatchEvent(new Event("nexusiq-theme"));
  }, []);

  return { theme, toggle };
}