import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    // Check if state exists
    if (location.state?.result) {
      setData(location.state.result);
    } else {
      // If user visits /result directly, redirect back to home
      navigate("/", { replace: true });
    }
  }, [location, navigate]);

  if (!data)
    return (
      <div className="h-screen flex justify-center items-center text-xl">
        Loading results...
      </div>
    );

  const { match_percentage, missing_keywords, suggestions } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-100 flex justify-center items-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/70 backdrop-blur-md shadow-2xl rounded-3xl p-10 max-w-3xl w-full"
      >
        <h1 className="text-4xl font-bold text-indigo-700 text-center mb-6">
          Resume Analysis Result
        </h1>

        <div className="text-center mb-6">
          <p className="text-6xl font-bold text-indigo-600">{match_percentage}%</p>
          <p className="text-gray-600">Match Percentage</p>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-purple-700 mb-2">
            Missing Keywords
          </h2>
          <div className="flex flex-wrap gap-2">
            {missing_keywords.map((kw, i) => (
              <span
                key={i}
                className="bg-indigo-200 text-indigo-700 px-3 py-1 rounded-full text-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-purple-700 mb-2">Suggestions</h2>
          <p className="text-gray-700 leading-relaxed">{suggestions}</p>
        </div>
      </motion.div>
    </div>
  );
}
