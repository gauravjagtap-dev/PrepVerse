// ContactUs.js
import React, { useEffect, useState } from 'react';
import './ContactUs.css';
import {
  FaEnvelope, FaPhoneAlt, FaGlobe,
  FaLinkedin, FaInstagram, FaGithub, FaTwitter
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function ContactUs() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    document.body.classList.add('hero-active');
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.classList.remove('hero-active');
    };
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
    script.onload = () => {
      if (window.AOS && typeof window.AOS.init === 'function') {
        window.AOS.init({ duration: 1000, once: true });
      }
    };
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="hero-active">
      <div className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="logo">PrepVerse</div>
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link to="/hero">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/feedback">Feedback</Link>
        </div>
        <div
          className={`hamburger ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          role="button"
          tabIndex={0}
          aria-label="Toggle Menu"
          onKeyPress={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-box" data-aos="zoom-in">
          <h2>Get in Touch</h2>
          <div className="contact-details">
            <p><FaEnvelope /> prepverseofficial@gmail.com</p>
            <p><FaPhoneAlt /> +91 98765 43210</p>
            <p><FaGlobe /> www.prepverse.in</p>
          </div>
          <div className="social-icons">
            <a href="https://www.linkedin.com/in/prepverse" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://www.instagram.com/prepverse" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://github.com/prepverse" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://twitter.com/prepverse" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
