const CSS_URL = "https://nexeditor.com/nexeditor/nexeditor-cdn.css";
const JS_URL = "https://nexeditor.com/nexeditor/nexeditor.js";
const ATTEMPTS = 3;

let loadPromise = null;

function addStylesheet() {
  if (document.querySelector(`link[data-nexeditor="css"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = CSS_URL;
  link.dataset.nexeditor = "css";
  document.head.appendChild(link);
}

function loadScript(attempt) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    // Later attempts bypass a cached failure
    script.src = attempt === 0 ? JS_URL : `${JS_URL}?retry=${Date.now()}`;
    script.async = true;
    script.dataset.nexeditor = "js";
    script.onload = () => {
      if (window.NexEditor) resolve(window.NexEditor);
      else {
        script.remove();
        reject(new Error("NexEditor script loaded but window.NexEditor is missing"));
      }
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Failed to load NexEditor script"));
    };
    document.head.appendChild(script);
  });
}

// NexEditor's stylesheet has global rules that restyle the rest of the admin UI, so it is removed when the editor closes.
// The script also injects global <style> tags (modal/utility rules) that override the admin list layout; they are
// detached with the editor and put back the next time it opens.
const INJECTED = 'style[data-nexeditor-immediate-modal], style[data-nexeditor-modal-fix]';
const detachedStyles = [];

export function removeNexEditorStyles() {
  document.querySelectorAll('link[data-nexeditor="css"]').forEach((l) => l.remove());
  document.querySelectorAll(INJECTED).forEach((s) => {
    detachedStyles.push(s);
    s.remove();
  });
}

// Loads the NexEditor stylesheet and script once per page, retrying on network failure.
export default function loadNexEditor() {
  addStylesheet();
  detachedStyles.splice(0).forEach((s) => document.head.appendChild(s));
  if (window.NexEditor) return Promise.resolve(window.NexEditor);
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    let lastError;
    for (let i = 0; i < ATTEMPTS; i++) {
      try {
        return await loadScript(i);
      } catch (e) {
        lastError = e;
        await new Promise((r) => setTimeout(r, 800 * (i + 1)));
      }
    }
    loadPromise = null;
    throw lastError;
  })();
  return loadPromise;
}