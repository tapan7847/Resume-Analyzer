import React from "react";

export default function FileUpload({ onFile }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Upload Resume (PDF)</label>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => onFile(e.target.files?.[0] || null)}
        className="w-full border p-2 rounded"
      />
    </div>
  );
}
