import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import axios from "axios";

const InterviewResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState({
    strengths: false,
    weaknesses: false,
    opportunities: false,
    threats: false,
  });
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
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
  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const { sessionId } = location.state || {};
        if (!sessionId) {
          console.error("Missing sessionId");
          return;
        }

        const res = await axios.post("http://localhost:5000/api/analyze", {
          sessionId,
        });

        setFeedback(res.data.feedback);
      } catch (error) {
        console.error("Error fetching feedback:", error);
        setFeedback({
          feedback: "Could not load AI feedback. Please try again later.",
          strengths: [],
          weaknesses: [],
          opportunities: [],
          threats: [],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [location.state]);

  const toggle = (section) => {
    setOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Loading Screen (Analyzing answers UI)
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1221] text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-bold text-blue-400 mb-2">Interview Ace</h1>
        <p className="text-gray-300 mb-10 text-center max-w-lg">
          Your personal AI-powered interview coach. Practice, get feedback, and
          land your dream job.
        </p>

        <div className="bg-[#121A2E] shadow-lg rounded-lg p-10 border border-gray-700 text-center w-full max-w-md">
          <div className="flex flex-col items-center">
            {/* Spinner */}
            <svg
              className="animate-spin h-12 w-12 text-blue-400 mb-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>

            <h2 className="text-xl font-semibold text-blue-400 mb-2">
              Analyzing your answers...
            </h2>
            <p className="text-gray-400">
              Our AI is generating your personalized feedback. This may take a
              moment.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="min-h-screen bg-[#0B1221] text-white flex items-center justify-center">
        <p className="text-red-400 text-lg">No feedback available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1221] text-white p-6">
      {/* Top Heading */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-400">
          Prepverse | Mock Interview
        </h1>
        <p className="text-gray-300">
          Your personalized interview performance breakdown
        </p>
      </div>

      {/* Interview Analysis */}
      <div className="bg-[#121A2E] shadow-lg rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-xl font-semibold text-blue-400 mb-3">
          Your Interview Analysis
        </h2>
        <p className="text-gray-300 leading-relaxed">{feedback.feedback}</p>
      </div>

      {/* SWOT Analysis */}
      <div className="bg-[#121A2E] shadow-lg rounded-lg p-6 border border-gray-700">
        <h2 className="text-xl font-semibold text-blue-400 mb-4">
          SWOT Analysis
        </h2>

        {["strengths", "weaknesses", "opportunities", "threats"].map((key) => (
          <div key={key} className="border-b border-gray-700 last:border-none">
            <button
              onClick={() => toggle(key)}
              className="flex justify-between items-center w-full py-3 text-left font-medium text-gray-200 hover:text-blue-400 transition-colors"
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
              {open[key] ? (
                <FaChevronUp className="text-blue-400" />
              ) : (
                <FaChevronDown className="text-blue-400" />
              )}
            </button>
            {open[key] && (
              <ul className="text-gray-400 pb-3 list-disc list-inside">
                {feedback[key]?.length > 0
                  ? feedback[key].map((item, idx) => <li key={idx}>{item}</li>)
                  : "No data provided."}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={() => navigate("/chat")}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg shadow-md transition-colors"
        >
          Start New Interview
        </button>
      </div>
    </div>
  );
};

export default InterviewResult;
