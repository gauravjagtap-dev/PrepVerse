import React, { useState, useEffect } from "react";
import correctSound from "../sounds/correct.mp3";
import wrongSound from "../sounds/wrong.mp3";
import { motion, AnimatePresence } from "framer-motion";

const QuizCard = ({
  question,
  options,
  answer,
  explanation,
  index,
  total,
  onNext,
  onPrev,
  isLast,
  increaseScore,
  onFinish,
}) => {
  const [selected, setSelected] = useState(null);
const [isCorrect, setIsCorrect] = useState(null);
const [showExplanation, setShowExplanation] = useState(false);
const [showConfirmPopup, setShowConfirmPopup] = useState(false);
const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Scroll effect for navbar
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    // Add local class to <body> for scoped styles
    document.body.classList.add("hero-active");

    // Load AOS CSS
    const aosCssLink = document.createElement("link");
    aosCssLink.href = "https://unpkg.com/aos@2.3.1/dist/aos.css";
    aosCssLink.rel = "stylesheet";
    aosCssLink.type = "text/css";
    aosCssLink.crossOrigin = "anonymous";
    document.head.appendChild(aosCssLink);

    // Load AOS JS
    const aosJsScript = document.createElement("script");
    aosJsScript.src = "https://unpkg.com/aos@2.3.1/dist/aos.js";
    aosJsScript.async = true;
    aosJsScript.onload = () => {
      if (window.AOS && typeof window.AOS.init === "function") {
        window.AOS.init({ duration: 1000, once: true });
      }
    };
    document.body.appendChild(aosJsScript);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.classList.remove("hero-active");

      if (document.head.contains(aosCssLink)) {
        document.head.removeChild(aosCssLink);
      }
      if (document.body.contains(aosJsScript)) {
        document.body.removeChild(aosJsScript);
      }
    };
  }, []);

  const sets = Array.from({ length: 20 }, (_, i) => ({
    title: `Quiz Set ${i + 1}`,
    description: "Test your placement skills with 20 questions!",
    progress: Math.floor(Math.random() * 100),
  }));


  const handleOptionClick = (option) => {
    if (selected) return; // Prevent multiple selections
    setSelected(option);
    const correct = option === answer;
    setIsCorrect(correct);

    if (correct) {
      new Audio(correctSound).play();
      increaseScore();
    } else {
      new Audio(wrongSound).play();
    }
    setShowExplanation(true);
  };

  useEffect(() => {
    // Reset state when question index changes
    setSelected(null);
    setIsCorrect(null);
    setShowExplanation(false);
    // Reset popup state as well when question changes
    setShowConfirmPopup(false);
  }, [index]);

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.9, y: -50, transition: { duration: 0.5, ease: "easeIn" } },
  };

  const optionVariants = {
    rest: {
      scale: 1,
      borderColor: "rgba(99, 102, 241, 0.2)",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      color: "#d1d5db",
      boxShadow: "0 0 10px rgba(0,0,0,0.5)",
      transition: { duration: 0.2 },
    },
    hover: {
      scale: 1.03,
      borderColor: "#6366f1",
      boxShadow: "0 0 35px rgba(99, 102, 241, 0.4)",
      backgroundColor: "rgba(99, 102, 241, 0.1)",
      color: "#ffffff",
      transition: { duration: 0.2 },
    },
    selectedCorrect: {
      scale: 1.05,
      background: "linear-gradient(to br, #059669, #10B981)",
      borderColor: "#10B981",
      boxShadow: "0 0 50px rgba(16, 185, 129, 0.8)",
      color: "#ffffff",
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    selectedWrong: {
      scale: 1.05,
      background: "linear-gradient(to br, #BE123C, #F43F5E)",
      borderColor: "#F43F5E",
      boxShadow: "0 0 50px rgba(244, 63, 94, 0.8)",
      color: "#ffffff",
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    disabled: {
      opacity: 0.4,
      backgroundColor: "rgba(255, 255, 255, 0.02)",
      borderColor: "rgba(99, 102, 241, 0.1)",
      color: "#6b7280",
      transition: { duration: 0.4 },
    },
  };

  const navButtonVariants = {
    rest: {
      scale: 1,
      boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.3)",
      backgroundPosition: "0% 50%",
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 40px rgba(168, 85, 247, 0.6)",
      backgroundPosition: "100% 50%",
      borderColor: "#a855f7",
      transition: { duration: 0.4, ease: "easeOut" },
    },
    tap: {
      scale: 0.95,
      boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.5)",
    },
    disabled: {
      opacity: 0.3,
      scale: 1,
      boxShadow: "none",
      borderColor: "#4b5563",
      background: "#1f2937",
      cursor: "not-allowed",
      color: "#6b7280",
    },
  };

  const finishButtonVariants = {
 ...navButtonVariants,
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 45px rgba(225, 29, 72, 0.7)",
      backgroundPosition: "100% 50%",
      borderColor: "#e11d48",
      transition: { duration: 0.4, ease: "easeOut" },
    }
  };

  // NEW: Variants for the confirmation popup
  const popupVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -50 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
    exit: { opacity: 0, scale: 0.8, y: 50, transition: { duration: 0.3, ease: "easeOut" } },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="bg-gradient-to-br from-black via-gray-900 to-indigo-950 min-h-[90vh] w-full max-w-5xl mx-auto p-12 rounded-3xl
                     shadow-[0_0_100px_rgba(120,50,220,0.15)] border border-indigo-900/50 backdrop-blur-xl relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-indigo-600 rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-blob animation-delay-4000"></div>
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-blob animation-delay-0"></div>
        </div>

        {/* Header */}
        <div className="flex justify-between items-center mb-10 relative z-10">
          <h2 className="text-5xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 drop-shadow-neon animate-fade-in-down">
            Question {index + 1} / {total}
          </h2>
          <motion.button
            variants={finishButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            // MODIFIED: Show confirmation popup instead of directly calling onFinish
            onClick={() => setShowConfirmPopup(true)}
            className="px-8 py-3.5 font-bold rounded-full text-white text-xl relative overflow-hidden
                        bg-gradient-to-r from-rose-700 via-pink-600 to-rose-700 bg-[length:200%_auto]
                        border-2 border-transparent transition-all duration-400 ease-in-out
                        flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-2xl"
          >
            <span className="absolute inset-0 rounded-full blur-sm bg-pink-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></span>
            <span className="relative z-10 flex items-center gap-2">
              <span role="img" aria-label="finish" className="text-2xl animate-pulse-light">
                🚨
              </span>{" "}
              Finish Quiz
            </span>
          </motion.button>
        </div>

        {/* Question Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-3xl text-gray-200 font-semibold mb-12 leading-relaxed tracking-wide drop-shadow-md relative z-10"
        >
          {question}
        </motion.p>

        {/* Option Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 relative z-10">
          {options.map((option, i) => {
            const isSelected = selected === option;
            const correct = option === answer;

            let currentVariant = "rest";
            if (selected) {
              if (correct) {
                currentVariant = "selectedCorrect";
              } else if (isSelected) {
                currentVariant = "selectedWrong";
              } else {
                currentVariant = "disabled";
              }
            }

            return (
              <motion.button
                key={i}
                variants={optionVariants}
                initial="rest"
                animate={currentVariant}
                whileHover={selected? "" : "hover"}
                whileTap={selected? "" : "tap"}
                className={`relative overflow-hidden px-10 py-8 min-h-[120px] rounded-2xl border text-2xl font-semibold transition-all duration-300 transform group text-left ${
                  selected? "cursor-not-allowed" : "cursor-pointer"
                }`}
                onClick={() => handleOptionClick(option)}
                disabled={!!selected}
              >
                <span className="relative z-10">{option}</span>
                {!selected && (
                  <motion.span
                    style={{
                      background: "radial-gradient(circle at 50% 0, rgba(167, 139, 250, 0.4), transparent 80%)"
                    }}
                    initial={{ opacity: 0, y: "100%" }}
                    whileHover={{ opacity: 1, y: "40%" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-0 pointer-events-none"
                  ></motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Explanation Reveal */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-14 p-8 rounded-xl bg-gray-900/50 border-l-4 border-indigo-500 text-indigo-200 shadow-xl relative z-10 text-lg leading-relaxed backdrop-blur-sm"
            >
              <strong className="text-xl text-indigo-400 mr-2">🧠 Explanation:</strong>{" "}
              {explanation}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-16 relative z-10">
          <motion.button
            variants={navButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            animate={index === 0? "disabled" : "rest"}
            onClick={onPrev}
            disabled={index === 0}
            className="relative overflow-hidden px-10 py-4 font-semibold text-lg rounded-full text-white
                        bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_auto]
                        border-2 border-transparent transition-all duration-400 ease-in-out
                        flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-xl"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span role="img" aria-label="previous">⬅</span> Previous
            </span>
          </motion.button>

          <motion.button
            variants={navButtonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            animate={isLast? "disabled" : "rest"}
            onClick={onNext}
            disabled={isLast}
            className="relative overflow-hidden px-10 py-4 font-semibold text-lg rounded-full text-white
                        bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 bg-[length:200%_auto]
                        border-2 border-transparent transition-all duration-400 ease-in-out
                        flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-xl"
          >
              <span className="relative z-10 flex items-center gap-2">
                Next <span role="img" aria-label="next">➡</span>
              </span>
          </motion.button>
        </div>
      </motion.div>

      {/* NEW: Confirmation Popup */}
      <AnimatePresence>
        {showConfirmPopup && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-2xl shadow-2xl border border-indigo-700/50 text-center max-w-md w-full relative z-10"
              variants={popupVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h3 className="text-3xl font-bold text-white mb-6">Finish Quiz?</h3>
              <p className="text-lg text-gray-300 mb-8">Are you sure you want to finish the quiz? You won't be able to return to this question.</p>
              <div className="flex justify-center gap-6">
                <motion.button
                  variants={navButtonVariants} // Reusing nav button variants for consistency
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => {
                    onFinish(); // Call the original onFinish prop
                    setShowConfirmPopup(false); // Close the popup
                  }}
                  className="px-8 py-3.5 font-bold rounded-full text-white text-xl relative overflow-hidden
                              bg-gradient-to-r from-rose-700 via-pink-600 to-rose-700 bg-[length:200%_auto]
                              border-2 border-transparent transition-all duration-400 ease-in-out
                              flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-2xl"
                >
                  Yes, Finish
                </motion.button>
                <motion.button
                  variants={navButtonVariants} // Reusing nav button variants for consistency
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => setShowConfirmPopup(false)} // Just close the popup
                  className="px-8 py-3.5 font-bold rounded-full text-white text-xl relative overflow-hidden
                              bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 bg-[length:200%_auto]
                              border-2 border-transparent transition-all duration-400 ease-in-out
                              flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-2xl"
                >
                  No, Continue
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default QuizCard;