// Workflow and capability detail for case studies where the delivered approach is confirmed.
// Only the equipment-image-analysis workflow is listed; other case studies show their written content.
export const CASE_DETAILS = {
  "equipment-image-analysis": {
    workflow: [
      { icon: "Camera", title: "Image ingestion", text: "Field photographs of equipment are brought into the workflow." },
      { icon: "ScanText", title: "Computer vision and OCR", text: "Equipment features and identifying text are read from each image." },
      { icon: "Database", title: "Equipment record matching", text: "Extracted details are compared with available equipment records." },
      { icon: "ShieldCheck", title: "Validation", text: "Uncertain or incomplete images are flagged for review." },
    ],
    capabilities: [
      { icon: "Eye", title: "Visual identification", text: "Recognise the target equipment category in photographs." },
      { icon: "ScanText", title: "Text extraction", text: "Read version information and identifiers using OCR." },
      { icon: "Database", title: "Record matching", text: "Locate records that match the target category." },
      { icon: "AlertTriangle", title: "Exception handling", text: "Agree how uncertain or incomplete images are handled." },
    ],
  },
};