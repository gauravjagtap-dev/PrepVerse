import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true }, // added sessionId
  role: { type: String, required: true },
  skills: { type: [String], required: true },
  experience: { type: Number, required: true },
  answers: [
    {
      question: { type: String, required: true },
      answer: { type: String, required: true }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
