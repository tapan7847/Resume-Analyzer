import React from "react";

export default function ResultCard({ result }) {
  const percent = Number(result?.match_percentage) || 0;
  const color = percent >= 80 ? "bg-green-400" : percent >= 50 ? "bg-yellow-400" : "bg-red-400";

  return (
    <div className="mt-6 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-3">Analysis Results</h2>

      <div className="mb-3">
        <div className="text-sm text-gray-600">Match</div>
        <div className="w-full bg-gray-200 h-6 rounded mt-1">
          <div className={`h-6 rounded ${color}`} style={{ width: `${percent}%` }}></div>
        </div>
        <div className="text-sm mt-1">{percent}%</div>
      </div>

      <div className="mb-3">
        <div className="font-medium">Missing Keywords</div>
        <div className="text-sm text-gray-700 mt-1">{(result?.missing_keywords || []).join(", ") || "None detected"}</div>
      </div>

      <div>
        <div className="font-medium">Suggestions</div>
        <div className="text-sm text-gray-700 mt-1">{result?.suggestions || "No suggestions provided."}</div>
      </div>
    </div>
  );
}
