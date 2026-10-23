import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import loadNexEditor, { removeNexEditorStyles } from "@/lib/loadNexEditor";

// Controlled NexEditor wrapper. value = HTML string, onChange(html) fires on edits.
// Ref exposes getHtml() and setHtml(html).
// Note: NexEditor.setContent() does not update the visible editor in the current CDN build
// (verified), so external value changes re-create the editor with initialContent instead.
const NexEditorField = forwardRef(function NexEditorField({ value = "", onChange }, ref) {
  const containerRef = useRef(null);
  const editorRef = useRef(null);
  const lastHtmlRef = useRef(value || "");
  const onChangeRef = useRef(onChange);
  const valueRef = useRef(value || "");
  const [status, setStatus] = useState("loading");
  const [initKey, setInitKey] = useState(0);

  onChangeRef.current = onChange;
  valueRef.current = value || "";

  useImperativeHandle(ref, () => ({
    getHtml: () => (editorRef.current ? editorRef.current.getContent() : valueRef.current),
    setHtml: (html) => {
      valueRef.current = html || "";
      lastHtmlRef.current = html || "";
      setInitKey((k) => k + 1);
    },
  }));

  // Initialise after the script has loaded and the container is mounted; once per initKey.
  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;

    loadNexEditor()
      .then((NexEditor) => {
        if (cancelled || !container || editorRef.current) return;
        editorRef.current = new NexEditor(container, {
          height: "400px",
          showToolbar: true,
          initialContent: valueRef.current,
          onContentChange: (html) => {
            lastHtmlRef.current = html;
            onChangeRef.current?.(html);
          },
        });
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));

    return () => {
      cancelled = true;
      const editor = editorRef.current;
      editorRef.current = null;
      if (editor && typeof editor.destroy === "function") editor.destroy();
      if (container) container.innerHTML = "";
    };
  }, [initKey]);

  useEffect(() => removeNexEditorStyles, []);

  // External value change (e.g. a record loaded for editing) that the editor didn't produce.
  useEffect(() => {
    const next = value || "";
    if (next === lastHtmlRef.current) return;
    lastHtmlRef.current = next;
    setInitKey((k) => k + 1);
  }, [value]);

  return (
    <div>
      {status === "loading" && <p className="text-sm text-nexus-muted">Loading editor…</p>}
      {status === "error" && (
        <p className="text-sm text-destructive">
          The editor could not be loaded. Check your connection and{" "}
          <button
            type="button"
            className="underline"
            onClick={() => {
              setStatus("loading");
              setInitKey((k) => k + 1);
            }}
          >
            try again
          </button>
          . If it keeps failing, make sure <strong>{window.location.hostname}</strong> is registered exactly
          like this (no https://, no trailing slash) in your NexEditor dashboard.
        </p>
      )}
      <div ref={containerRef} />
    </div>
  );
});

export default NexEditorField;