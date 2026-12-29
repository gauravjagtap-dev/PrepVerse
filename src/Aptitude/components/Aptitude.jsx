// src/components/Aptitude.jsx
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import SetCard from "./SetCard";

const Aptitude = () => {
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

  return (
    <div className="min-h-screen bg-black text-white overflow-y-auto">
      <Navbar scrolled={scrolled} />

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-4 text-purple-300">
          Aptitude Section
        </h2>

        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950 py-10 px-4">
          <h1
            className="text-center text-4xl font-bold text-cyan-400 mb-10"
            data-aos="fade-up"
          >
            Practice Aptitude
          </h1>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-16 place-items-center">


            {sets.map((set, index) => (
              <div data-aos="zoom-in" key={index}>
                <SetCard
                  index={index}
                  total={sets.length}
                  title={set.title}
                  description={set.description}
                  progress={set.progress}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aptitude;
