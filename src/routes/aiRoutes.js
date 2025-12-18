import express from "express";
import { processAI, summarizeCustomContent, getOrGenerateSummary } from "../controllers/aiProcessController.js";

const router = express.Router();

router.get("/process-ai", processAI);
router.post("/summarize", summarizeCustomContent);
router.get("/summary/:id", getOrGenerateSummary);

export default router;
