import React, { useState, useEffect } from 'react';
import './index.css';
import CodingProblem from './CodingProblem';
import axios from 'axios';
import "@fontsource/inter";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import Navbar from './Navbar';
export default function App() {
  const [problems, setProblems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await axios.get('http://localhost:4000/problems');
        setProblems(res.data);
      } catch (error) {
        console.error("Failed to fetch problems:", error);
      }
    };

    fetchProblems();
  }, []);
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

      return () => {
        window.removeEventListener('scroll', handleScroll);
        document.body.classList.remove('hero-active');

        if (document.head.contains(aosCssLink)) {
          document.head.removeChild(aosCssLink);
        }
        if (document.body.contains(aosJsScript)) {
          document.body.removeChild(aosJsScript);
        }
      };
    }, []);

  return (
    <>
    <div>
        <Navbar/>
    </div>
    <div className='cx'>
      <h1 className='l'>Prepverse | Coding Problems</h1>

      {!selectedId ? (
        <div className="problem-list">
          {problems.map((p) => (
            <div key={p._id} className="problem-card">
              <h2 className="problem-title">{p.title}</h2>
              <p>{p.description?.slice(0, 80)}...</p>
              <button
                onClick={() => setSelectedId(p._id)}
                className="solve-button"
              >
                Solve
              </button>
            </div>
          ))}
        </div>
      ) : (
        <CodingProblem problemId={selectedId} onBack={() => setSelectedId(null)} />
      )}
    </div>
    </>

  );
}
