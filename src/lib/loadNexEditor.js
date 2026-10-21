const CSS_URL = "https://nexeditor.com/nexeditor/nexeditor.css";
const JS_URL = "https://nexeditor.com/nexeditor/nexeditor.js";

let loadPromise = null;

// Loads the NexEditor stylesheet and script exactly once per page, however many editors mount.
export default function loadNexEditor() {
  if (window.NexEditor) return Promise.resolve(window.NexEditor);
  if (loadPromise) return loadPromise;

  if (!document.querySelector(`link[data-nexeditor="css"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = CSS_URL;
    link.dataset.nexeditor = "css";
    document.head.appendChild(link);
  }

  loadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = JS_URL;
    script.async = true;
    script.dataset.nexeditor = "js";
    script.onload = () => {
      if (window.NexEditor) resolve(window.NexEditor);
      else reject(new Error("NexEditor script loaded but window.NexEditor is missing"));
    };
    script.onerror = () => {
      loadPromise = null;
      script.remove();
      reject(new Error("Failed to load NexEditor script"));
    };
    document.head.appendChild(script);
  });
  return loadPromise;
}