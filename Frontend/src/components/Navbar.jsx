import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg fixed top-0 left-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-semibold tracking-wide">
          AI Resume Analyzer
        </Link>
        <div className="space-x-6 text-lg">
          <Link className="hover:text-yellow-300 transition" to="/">Home</Link>
          <Link className="hover:text-yellow-300 transition" to="/result">Results</Link>
        </div>
      </div>
    </motion.nav>
  );
}
