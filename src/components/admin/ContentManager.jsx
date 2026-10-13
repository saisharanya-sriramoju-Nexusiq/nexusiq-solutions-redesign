import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ContentList from "./ContentList";
import ContentForm from "./ContentForm";

// mode: null = list, {record} = form (record null for new)
export default function ContentManager({ config }) {
  const [mode, setMode] = useState(null);
  const qc = useQueryClient();

  if (mode) {
    return (
      <ContentForm
        config={config}
        record={mode.record}
        onDone={(saved) => {
          if (saved) {
            qc.invalidateQueries({ queryKey: ["admin-content", config.entity] });
            qc.invalidateQueries({ queryKey: ["public-content", config.entity] });
          }
          setMode(null);
        }}
      />
    );
  }
  return <ContentList config={config} onAdd={() => setMode({ record: null })} onEdit={(record) => setMode({ record })} />;
}