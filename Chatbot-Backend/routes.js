import express from "express";
import { generateInterviewQuestions, saveInterviewAnswers, analyzeInterview } from "./controller.js";

const router = express.Router();

// Generate interview questions
router.post("/generate-questions", generateInterviewQuestions);

// Save interview answers
router.post("/save-answers", saveInterviewAnswers);

// Unified AI analysis endpoint
router.post("/analyze", analyzeInterview);

export default router;
