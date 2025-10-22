import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import resumeRoutes from "./routes/resumeRoutes.js";
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json());

// Healthcheck
app.get("/", (req, res) => res.send("AI Resume Analyzer API"));

// Connect DB only if MONGO_URI set
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI, { autoIndex: true })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));
}

app.use("/api/analyze", resumeRoutes);

// Error handler (basic)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});
  app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
