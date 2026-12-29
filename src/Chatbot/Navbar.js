import React, { useState, useEffect } from "react";
import { FaUserCircle, FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [hideNavbar, setHideNavbar] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  const navLinks = [
    { name: "Home",   href: "/dashboard" },
    { name: "Aptitude Questions", href: "/aptitude" },
    { name: "Coding Problems", href: "/code" },
    { name: "Mock Interview", href: "/chat" },
    { name: "Resume Analyzer", href: "/resume" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setHideNavbar(true);
      } else {
        setHideNavbar(false);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        hideNavbar ? "-translate-y-full" : "translate-y-0"
      } ${darkMode ? "bg-black/70 text-white" : "bg-white/70 text-black"} backdrop-blur-lg shadow-xl`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between h-[90px]">
        {/* Logo */}
        <div className="text-3xl font-bold tracking-wide">
          Prep<span className="text-blue-400">Verse</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10 text-lg font-medium">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="relative group"
            >
              <span className="group-hover:text-blue-400 transition">
                {link.name}
              </span>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">
          <button onClick={toggleDarkMode}>
            {darkMode ? (
              <FaSun className="text-2xl hover:text-yellow-300 transition" />
            ) : (
              <FaMoon className="text-2xl hover:text-blue-600 transition" />
            )}
          </button>
          <FaUserCircle className="text-3xl hover:text-blue-400 transition" />
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleDarkMode}>
            {darkMode ? (
              <FaSun className="text-xl" />
            ) : (
              <FaMoon className="text-xl" />
            )}
          </button>
          <button onClick={toggleMenu}>
            {isOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-[90px] left-0 w-full transition-all duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${darkMode ? "bg-black/90 text-white" : "bg-white text-black"} backdrop-blur-md shadow-lg`}
      >
        <div className="px-6 py-4 space-y-5">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="block hover:text-blue-400 text-lg transition"
            >
              {link.name}
            </a>
          ))}
          <hr className="border-white/20" />
          <a href="#" className="flex items-center gap-2 hover:text-blue-400">
            <FaUserCircle className="text-xl" />
            Account
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;