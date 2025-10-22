import React from "react";

export default function JobInput({ value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Job Description</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={8}
        className="w-full border p-2 rounded" placeholder="Paste job description here..."></textarea>
    </div>
  );
}
