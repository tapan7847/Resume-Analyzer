import express from "express";
import multer from "multer";
import { analyzeResume, getLastAnalysis } from "../controllers/resumeController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// ✅ Upload & analyze
router.post("/", upload.single("resume"), analyzeResume);

// Optional: fetch last analysis
router.get("/last-analysis", getLastAnalysis);

export default router;
