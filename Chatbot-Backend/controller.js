import { getQuestionsForRole } from "./questions.js";
import Interview from "./model.js";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";
// Generate questions based on role
export const generateInterviewQuestions = (req, res) => {
  try {
    const { role } = req.body;
    if (!role) return res.status(400).json({ error: "Please provide a role." });

    const questions = getQuestionsForRole(role);
    res.json({ questions });
  } catch (error) {
    console.error("❌ Error generating questions:", error.message);
    res.status(500).json({ error: "Failed to generate questions" });
  }
};

// Save or update interview answers in MongoDB
export const saveInterviewAnswers = async (req, res) => {
  try {
    const { role, skills, experience, answers, sessionId } = req.body;

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ success: false, message: "No answers provided" });
    }

    if (!sessionId) {
      return res.status(400).json({ success: false, message: "Session ID is required" });
    }

    let interview = await Interview.findOne({ sessionId });

    if (!interview) {
      interview = new Interview({ sessionId, role, skills, experience, answers });
    } else {
      interview.answers.push(...answers);
    }

    await interview.save();
    res.json({ success: true, message: "Answers saved successfully" });
  } catch (err) {
    console.error("Error saving answers:", err.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Unified AI Analysis (Gemini or Default AI)
export const analyzeInterview = async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ error: "Missing sessionId" });
    }

    const interview = await Interview.findOne({ sessionId });
    if (!interview) {
      return res.status(404).json({ error: "Interview not found" });
    }

    // Initialize Gemini AI
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Construct prompt
    const prompt = `
You are an AI interview evaluator.
Here are the candidate's details:
Role: ${interview.role}
Skills: ${interview.skills.join(", ")}
Experience: ${interview.experience} years

Here are their answers:
${interview.answers
      .map((a, i) => `${i + 1}. Q: ${a.question}\n   A: ${a.answer}`)
      .join("\n")}

Please provide structured feedback in the following JSON format:
{
  "feedback": "Overall performance summary",
  "strengths": ["..."],
  "weaknesses": ["..."],
  "opportunities": ["..."],
  "threats": ["..."]
}
    `;

    // Generate content using Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    let feedback;
    try {
      // Remove markdown code fences if present
      text = text.replace(/```json\s*|\s*```/g, "");
      feedback = JSON.parse(text);
    } catch {
      feedback = { rawResponse: text };
    }

    res.json({ feedback });
  } catch (error) {
    console.error("Error analyzing interview:", error.message || error);
    res.status(500).json({ error: "Failed to analyze interview" });
  }
};
