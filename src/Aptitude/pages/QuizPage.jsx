// src/pages/QuizPage.jsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QuizCard from "../components/QuizCard";

// Import all 20 quiz sets
import quizSet1 from "../data/quizSet1";
import quizSet2 from "../data/quizSet2";
import quizSet3 from "../data/quizSet3";
import quizSet4 from "../data/quizSet4";
import quizSet5 from "../data/quizSet5";
import quizSet6 from "../data/quizSet6";
import quizSet7 from "../data/quizSet7";
import quizSet8 from "../data/quizSet8";
import quizSet9 from "../data/quizSet9";
import quizSet10 from "../data/quizSet10";
import quizSet11 from "../data/quizSet11";
import quizSet12 from "../data/quizSet12";
import quizSet13 from "../data/quizSet13";
import quizSet14 from "../data/quizSet14";
import quizSet15 from "../data/quizSet15";
import quizSet16 from "../data/quizSet16";
import quizSet17 from "../data/quizSet17";
import quizSet18 from "../data/quizSet18";
import quizSet19 from "../data/quizSet19";
import quizSet20 from "../data/quizSet20";

const quizMap = {
  quizSet1,
  quizSet2,
  quizSet3,
  quizSet4,
  quizSet5,
  quizSet6,
  quizSet7,
  quizSet8,
  quizSet9,
  quizSet10,
  quizSet11,
  quizSet12,
  quizSet13,
  quizSet14,
  quizSet15,
  quizSet16,
  quizSet17,
  quizSet18,
  quizSet19,
  quizSet20,
};

const QuizPage = () => {
  const { setId } = useParams(); // e.g., "quizSet3"
  const navigate = useNavigate();

  // Dynamically select the correct quiz set
  const quizData = quizMap[setId] || quizSet1; // fallback to quizSet1

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleNext = () => {
    if (currentIndex < quizData.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const increaseScore = () => setScore((prev) => prev + 1);

  const handleFinish = () => navigate("/result", { state: { score } });

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <QuizCard
        question={quizData[currentIndex].question}
        options={quizData[currentIndex].options}
        answer={quizData[currentIndex].answer}
        explanation={quizData[currentIndex].explanation}
        index={currentIndex}
        total={quizData.length}
        onNext={handleNext}
        onPrev={handlePrev}
        isLast={currentIndex === quizData.length - 1}
        increaseScore={increaseScore}
        onFinish={handleFinish}
      />
    </div>
  );
};

export default QuizPage;
