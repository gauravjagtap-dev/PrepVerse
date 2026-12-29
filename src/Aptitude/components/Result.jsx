// src/components/Result.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { motion } from "framer-motion";

const Result = () => {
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


  const location = useLocation();
  const navigate = useNavigate();
  const score = location.state?.score || 0;

  // ✅ Use dynamic total questions instead of hardcoded 10
  const totalPossibleScore = location.state?.totalQuestions || 20;

  const pieData = [
    { name: "Correct Answers", value: score },
    { name: "Incorrect Answers", value: totalPossibleScore - score },
  ];

  const PIE_COLORS = ["#14B8A6", "#EF4444"];

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    index,
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text
        x={x}
        y={y}
        fill="#F3F4F6"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="font-extrabold text-lg sm:text-xl lg:text-2xl drop-shadow-lg"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const radarData = [
    { subject: "Accuracy", A: score * 9 + (Math.random() * 10), fullMark: totalPossibleScore * 10 },
    { subject: "Speed", A: score * 8 + (Math.random() * 10), fullMark: totalPossibleScore * 10 },
    { subject: "Knowledge", A: score * 10 + (Math.random() * 5), fullMark: totalPossibleScore * 10 },
    { subject: "Logic", A: score * 7 + (Math.random() * 15), fullMark: totalPossibleScore * 10 },
    { subject: "Problem-Solving", A: score * 9 + (Math.random() * 10), fullMark: totalPossibleScore * 10 },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 12,
        delay: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 0px 25px rgba(168, 85, 247, 0.8)",
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 },
    },
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-10 font-sans overflow-hidden
                    bg-gradient-to-br from-gray-950 via-zinc-950 to-black">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <motion.div
        className="relative bg-gray-900 bg-opacity-70 backdrop-filter backdrop-blur-lg border border-gray-700
                   p-6 sm:p-10 rounded-3xl shadow-3xl w-full max-w-2xl lg:max-w-3xl
                   transform transition duration-700 ease-out-back
                   hover:shadow-purple-900/50 hover:border-purple-600/50
                   flex flex-col items-center z-10"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text
                     bg-gradient-to-r from-teal-400 via-blue-400 to-purple-500 mb-4 sm:mb-6 text-center
                     drop-shadow-lg leading-tight"
          variants={itemVariants}
        >
          Quiz Odyssey Completed! 🚀
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-6 sm:mb-8 text-center"
          variants={itemVariants}
        >
          Your Stellar Performance:{" "}
          <motion.span
            className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500
                       text-4xl sm:text-5xl lg:text-6xl inline-block animate-glow-pulse"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 150 }}
          >
            {score}
          </motion.span>{" "}
          of{" "}
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            {totalPossibleScore}
          </span>
        </motion.p>

        <motion.div
          style={{ width: "100%", height: 350 }}
          className="mb-8 p-2 bg-gray-900 bg-opacity-50 rounded-xl shadow-inner-xl border border-gray-700"
          variants={itemVariants}
        >
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={4}
                dataKey="value"
                isAnimationActive={true}
                animationEasing="ease-out"
                animationDuration={1500}
                labelLine={false}
                label={renderCustomizedLabel}
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={PIE_COLORS[index % PIE_COLORS.length]}
                    style={{ filter: "drop-shadow(0px 0px 5px rgba(0,0,0,0.5))" }}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  color: "#E2E8F0",
                  borderRadius: "12px",
                  border: "1px solid rgba(75, 85, 99, 0.8)",
                  padding: "15px",
                  fontSize: "1.2rem",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                  backdropFilter: "blur(8px)",
                }}
                itemStyle={{ color: "#90CDF4", fontWeight: "bold" }}
                labelStyle={{ color: "#CBD5E0", fontSize: "1.1rem" }}
              />
              <Legend
                verticalAlign="bottom"
                height={50}
                wrapperStyle={{
                  paddingTop: "30px",
                  fontWeight: "bold",
                  fontSize: "1.3rem",
                  color: "#CBD5E0",
                  textShadow: "0px 0px 5px rgba(0,0,0,0.3)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text
                     bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-500 mb-4 sm:mb-6 text-center mt-10
                     drop-shadow-lg leading-tight"
          variants={itemVariants}
        >
          Cognitive Metrics 🧠
        </motion.h2>
        <motion.div
          style={{ width: "100%", height: 450 }}
          className="mb-8 p-2 bg-gray-900 bg-opacity-50 rounded-xl shadow-inner-xl border border-gray-700"
          variants={itemVariants}
        >
          <ResponsiveContainer>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#4A5568" strokeDasharray="5 5" className="opacity-70" />
              <PolarAngleAxis
                dataKey="subject"
                stroke="#A0AEC0"
                tickFormatter={(value) => value}
                tick={{ fill: "#E2E8F0", fontSize: '1.2rem', fontWeight: 'bold' }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, totalPossibleScore * 10]}
                stroke="#6B7280"
                tickCount={6}
                tick={{ fill: "#A0AEC0", fontSize: '1rem' }}
                label={{ value: 'Proficiency', position: 'insideTop', fill: '#CBD5E0', dy: -10, fontWeight: 'bold' }}
              />
              <Radar
                name="Your Performance"
                dataKey="A"
                stroke="url(#radarStrokeGradient)"
                strokeWidth={4}
                fill="url(#radarFillGradient)"
                fillOpacity={0.7}
                dot={{
                  r: 6,
                  fill: "#38BDF8",
                  strokeWidth: 3,
                  stroke: "#FFFFFF",
                  className: "shadow-lg animate-pulse",
                }}
                isAnimationActive={true}
                animationEasing="ease-in-out"
                animationDuration={2000}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  color: "#E2E8F0",
                  borderRadius: "12px",
                  border: "1px solid rgba(75, 85, 99, 0.8)",
                  padding: "15px",
                  fontSize: "1.2rem",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                  backdropFilter: "blur(8px)",
                }}
                itemStyle={{ color: "#90CDF4", fontWeight: "bold" }}
                labelStyle={{ color: "#CBD5E0", fontSize: "1.1rem" }}
              />
              <Legend
                verticalAlign="bottom"
                height={50}
                wrapperStyle={{
                  paddingTop: "30px",
                  fontWeight: "bold",
                  fontSize: "1.3rem",
                  color: "#CBD5E0",
                  textShadow: "0px 0px 5px rgba(0,0,0,0.3)",
                }}
              />
              <defs>
                <linearGradient id="radarFillGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.4} />
                </linearGradient>
                <linearGradient id="radarStrokeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity={1} />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity={1} />
                </linearGradient>
              </defs>
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6 mt-12 w-full"
          variants={itemVariants}
        >
          <motion.button
            onClick={() => navigate("/aptitude")}
            className="relative px-10 py-5 bg-gradient-to-br from-purple-700 to-indigo-800 text-white text-xl font-extrabold rounded-full
                       shadow-xl hover:shadow-purple-700/70 transition-all duration-300 ease-out-back
                       w-full sm:w-auto overflow-hidden group border-2 border-purple-500
                       active:scale-95 active:shadow-none"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <span className="relative z-10">Explore More Quizzes</span>
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
          </motion.button>

          <motion.button
            onClick={() => navigate("/dashboard")}
            className="relative px-10 py-5 bg-gradient-to-br from-blue-700 to-cyan-800 text-white text-xl font-extrabold rounded-full
                       shadow-xl hover:shadow-cyan-700/70 transition-all duration-300 ease-out-back
                       w-full sm:w-auto overflow-hidden group border-2 border-blue-500
                       active:scale-95 active:shadow-none"
            variants={buttonVariants}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px rgba(6, 182, 212, 0.8)" }}
            whileTap="tap"
          >
            <span className="relative z-10">Back to Dashboard</span>
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Result;
