import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema({
  email: { type: String },
  resumeText: { type: String },
  jobDescription: { type: String },
  result: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Analysis || mongoose.model("Analysis", analysisSchema);
