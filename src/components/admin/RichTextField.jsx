import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const MODULES = {
  toolbar: [
    [{ header: [2, 3, false] }],
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "link"],
    ["clean"],
  ],
};

export default function RichTextField({ value, onChange }) {
  return (
    <div className="rounded-md bg-white [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:text-base">
      <ReactQuill theme="snow" value={value || ""} onChange={onChange} modules={MODULES} />
    </div>
  );
}