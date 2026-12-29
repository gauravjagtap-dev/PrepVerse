import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
export default function InterviewSetup() {
    const navigate = useNavigate();
    const [role, setRole] = useState("");
    const [skills, setSkills] = useState("");
    const [experience, setExperience] = useState(0);
    const [error, setError] = useState("");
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
    return (
        <>
        <div>
            <Navbar/>
        </div>
        <div className="min-h-screen bg-[#0B0D21] flex flex-col items-center justify-center text-white px-4">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold">Prepverse | Mock Interview</h1>
                <p className="text-gray-400 mt-2 max-w-lg">
                    Your personal AI-powered interview coach. Practice, get feedback, and land your dream job.
                </p>
            </div>

            {/* Card */}
            <div className="bg-[#111432] p-6 rounded-lg shadow-lg w-full max-w-lg">
                <h2 className="text-2xl font-semibold text-center mb-6">
                    Prepare for Your Interview
                </h2>

                {/* Error Message */}
                {error && (
                    <p className="text-red-500 mb-4 text-center font-medium">{error}</p>
                )}

                {/* Role Selector */}
                <div className="mb-4">
                    <label className="block mb-2 text-sm">Select a Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full p-3 bg-[#0B0D21] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                        <option value="">Choose the role you're interviewing for</option>
                        <option>Frontend Developer</option>
                        <option>Backend Developer</option>
                        <option>Fullstack Developer</option>
                        <option>Cloud Engineer</option>
                        <option>Data Scientist</option>
                        <option>DevOps Engineer</option>
                        <option>AI/ML Engineer</option>
                        <option>Cybersecurity Specialist</option>
                    </select>
                </div>

                {/* Skills Input */}
                <div className="mb-4">
                    <label className="block mb-2 text-sm">Your Skills</label>
                    <input
                        type="text"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="e.g., React, Node.js, Python, AWS"
                        className="w-full p-3 bg-[#0B0D21] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Enter your skills, separated by commas.
                    </p>
                </div>

                {/* Years of Experience */}
                <div className="mb-6">
                    <label className="block mb-2 text-sm">Years of Experience</label>
                    <input
                        type="number"
                        min="0"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full p-3 bg-[#0B0D21] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                </div>

                {/* Button */}
                <button
                    className="w-full flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 rounded-md transition"
                    onClick={() => {
                        // Validation before routing
                        if (!role) {
                            setError("Please select a role.");
                            return;
                        }
                        if (!skills.trim()) {
                            setError("Please enter at least one skill.");
                            return;
                        }
                        if (experience < 0) {
                            setError("Experience must be zero or more.");
                            return;
                        }

                        // Clear error and route
                        setError("");
                        localStorage.setItem(
                            "interviewData",
                            JSON.stringify({
                                role,
                                technologies: skills.split(",").map((s) => s.trim()),
                                experience,
                            })
                        );
                        navigate("/interview");
                    }}
                >
                    🚀 Start Interview
                </button>
            </div>
        </div>
        </>
    );
}
