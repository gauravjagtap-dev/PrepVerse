// src/components/SetCard.jsx
import React from "react";
import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const SetCard = ({ title, description, index, total, progress }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      onClick={() => navigate(`/quiz/quizSet${index + 1}`)}
      className="group cursor-pointer w-full max-w-[420px] h-48 sm:h-52 transition-transform duration-300 transform hover:scale-105"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
    >
      <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-4 flex flex-col justify-between group-hover:shadow-cyan-500/20 transition-shadow duration-500">
        {/* Top Row */}
        <div className="flex justify-between items-center text-sm text-gray-400">
          <BookOpen className="text-cyan-400 w-5 h-5" />
          <span>{`Set ${index + 1}/${total}`}</span>
        </div>

        {/* Main Content */}
        <div className="mt-1">
          <h2 className="text-lg sm:text-xl font-bold text-white">{title}</h2>
          <p className="text-sm text-gray-300 mt-1 line-clamp-2">{description}</p>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 w-full bg-gray-700/40 rounded-full h-2 overflow-hidden">
          <div
            className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SetCard;
