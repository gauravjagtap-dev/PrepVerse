import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

const InterviewPage = () => {
  const navigate = useNavigate();
  const [isTyping, setIsTyping] = useState(false);
  const [answer, setAnswer] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState({ role: "", technologies: [], experience: 0 });
  const [sessionId, setSessionId] = useState("");
  const [userAnswers, setUserAnswers] = useState([]);

  const currentQuestion = questions[currentIndex];

  // Generate sessionId
  useEffect(() => {
    const existingSession = localStorage.getItem("sessionId");
    if (existingSession) setSessionId(existingSession);
    else {
      const newSession = uuidv4();
      setSessionId(newSession);
      localStorage.setItem("sessionId", newSession);
    }
  }, []);

  // Voice narration
  useEffect(() => {
    if (!currentQuestion) return;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentQuestion);
      utterance.lang = "en-US";
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentQuestion]);

  // Fetch questions
  useEffect(() => {
    const interviewData = JSON.parse(localStorage.getItem("interviewData"));
    if (!interviewData) {
      navigate("/");
      return;
    }

    setUserInfo({
      role: interviewData.role,
      technologies: interviewData.technologies || [],
      experience: interviewData.experience || 0,
    });

    const fetchQuestions = async () => {
      try {
        const res = await axios.post("http://localhost:5000/api/generate-questions", {
          role: interviewData.role,
        });
        setQuestions(res.data.questions);
      } catch (error) {
        console.error("Error fetching questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [navigate]);
const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      // Scroll effect for navbar
      const handleScroll = () => {
        setScrolled(window.scrollY > 10);
      };
      window.addEventListener('scroll', handleScroll);

      // Add local class to <body> for scoped styles
      document.body.classList.add('hero-active');

      // Load AOS CSS
      const aosCssLink = document.createElement('link');
      aosCssLink.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
      aosCssLink.rel = 'stylesheet';
      aosCssLink.type = 'text/css';
      aosCssLink.crossOrigin = 'anonymous';
      document.head.appendChild(aosCssLink);

      // Load AOS JS
      const aosJsScript = document.createElement('script');
      aosJsScript.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
      aosJsScript.async = true;
      aosJsScript.onload = () => {
        if (window.AOS && typeof window.AOS.init === 'function') {
          window.AOS.init({ duration: 1000, once: true });
        }
      };
      document.body.appendChild(aosJsScript);
    });
  const progress = ((currentIndex + 1) / (questions.length || 1)) * 100;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1123] text-white flex items-center justify-center">
        Loading your questions...
      </div>
    );
  }

  // Submit typed answer
  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;

    const newAnswer = { question: currentQuestion, answer };

    // Save in local state
    setUserAnswers(prev => [...prev, newAnswer]);

    // Save to backend immediately
    try {
      await axios.post("http://localhost:5000/api/save-answers", {
        sessionId,
        role: userInfo.role,
        skills: userInfo.technologies,
        experience: userInfo.experience,
        answers: [newAnswer],
      });
    } catch (err) {
      console.error("Error saving answer:", err);
    }

    setAnswer("");
    setIsTyping(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // End interview → send all answers to Gemini
  const handleEndInterview = async () => {
  if (!userAnswers.length) {
    navigate("/r", { state: { sessionId } });
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/api/analyze", {
      sessionId,
      role: userInfo.role,
      skills: userInfo.technologies,
      experience: userInfo.experience,
      answers: userAnswers,
    });

    // Optional: store feedback locally
    localStorage.setItem("interviewAnalysis", JSON.stringify(res.data.feedback));
  } catch (err) {
    console.error("Error generating AI feedback:", err);
  } finally {
    navigate("/r", { state: { sessionId } });
  }
};


  return (
    <div className="min-h-screen bg-[#0f1123] text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-2">Prepverse | Mock Interview</h1>
      <p className="text-gray-300 mb-4 text-center max-w-xl">
        Your personal AI-powered interview coach. Practice, get feedback, and land your dream job.
      </p>

      {/* User Info */}
      <div className="bg-[#111432] p-4 rounded-lg mb-6 text-gray-200 w-full max-w-3xl">
        <p><strong>Role:</strong> {userInfo.role}</p>
        <p><strong>Skills:</strong> {userInfo.technologies.length > 0 ? userInfo.technologies.join(", ") : "N/A"}</p>
        <p><strong>Experience:</strong> {userInfo.experience} {userInfo.experience === 1 ? "year" : "years"}</p>
      </div>

      {/* Question Card */}
      <div className="bg-[#12142c] rounded-xl p-6 w-full max-w-3xl shadow-lg flex flex-col">
        <h2 className="text-xl font-semibold text-center mb-4">
          Question {currentIndex + 1} of {questions.length}
        </h2>
        <div className="w-full bg-[#1f2140] rounded-full h-4 mb-6">
          <div
            className="bg-[#5d5fef] h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="text-lg text-center mb-6">{currentQuestion}</p>

        {isTyping ? (
          <>
            <textarea
              className="w-full bg-[#0f1123] border border-gray-600 rounded-lg p-3 text-gray-200 focus:outline-none focus:border-blue-500 resize-none mb-6"
              rows="5"
              placeholder="Type your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            ></textarea>

            <div className="flex justify-end gap-4">
              <button onClick={() => setIsTyping(false)} className="text-white hover:underline">Cancel</button>
              <button
                onClick={handleSubmitAnswer}
                className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                📤 Submit Answer
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                className="bg-[#0f1123] border border-gray-500 py-3 rounded-lg flex items-center justify-center hover:bg-gray-800 transition"
                onClick={() => setIsTyping(true)}
              >
                <span className="mr-2">⌨️</span> Type Answer
              </button>
              <button className="bg-[#0f1123] border border-gray-500 py-3 rounded-lg flex items-center justify-center hover:bg-gray-800 transition">
                <span className="mr-2">🎤</span> Record Answer
              </button>
            </div>

            <button
              className="bg-red-800 hover:bg-red-700 w-full py-3 rounded-lg flex items-center justify-center transition"
              onClick={handleEndInterview}
            >
              🚩 End Interview
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewPage;
