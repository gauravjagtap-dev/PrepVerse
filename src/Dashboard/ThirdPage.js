import React, { useEffect ,useState} from 'react';
import './New.css';
import SolarSystem from './SolarSystem';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaLayerGroup, FaComments, FaStar, FaLock } from 'react-icons/fa';
import Navbar from './Navbar';
function App() {
  const username = "Gaurav";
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
    <div>
      <Navbar />
    <div>
      <header className="hero">
        <SolarSystem username={username} />
      </header>

      <main className="content"
        style={{
    backgroundImage: "url('../public/textures/starfield.jpeg')",
    backgroundRepeat: "repeat",
    backgroundSize: "cover",
    backgroundAttachment: "fixed",
    padding: "40px",
    position: "relative",
    zIndex: 1,
  }}>
        <section id="why">
  <h2 className="section-title" data-aos="fade-up">✨ Why PrepVerse is Special</h2>
  <div className="cards">
    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      data-aos="zoom-in"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '1rem',
        gap: '1rem',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: 80,
          height: 80,
          transformOrigin: 'center center',
        }}
      >
        <FaLaptopCode size={40} color="#4F46E5" />
      </motion.div>
      <h3>Hands-on Placement Training</h3>
      <p>💡 Interactive sessions and a user-friendly interface for placement preparation</p>
    </motion.div>

    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      data-aos="zoom-in"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '1rem',
        gap: '1rem',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: 80,
          height: 80,
          transformOrigin: 'center center',
        }}
      >
        <FaLayerGroup size={40} color="#10B981" />
      </motion.div>
      <h3>All-in-One</h3>
      <p>🧩 Practice coding, soft skills, system design & resume analyzing in one place.</p>
    </motion.div>

    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      data-aos="zoom-in"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '1rem',
        gap: '1rem',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: 80,
          height: 80,
          transformOrigin: 'center center',
        }}
      >
        <FaComments size={40} color="#F59E0B" />
      </motion.div>
      <h3>Mock Interview</h3>
      <p>🎤 Access the mock interview feature free!</p>
    </motion.div>
  </div>
</section>

        <section id="faqs">
          <h2 className="section-title" data-aos="fade-up">❓ FAQs</h2>
          <details data-aos="fade-up">
            <summary>💸 Is PrepVerse free?</summary>
            <p>✅ Yes! Basic features are free forever.</p>
          </details>
          <details data-aos="fade-up">
            <summary>📅 How do I book a mock interview?</summary>
            <p>🗓️ Simply click on the Mock Interview section and choose your slot. Our AI will guide you through.</p>
          </details>
          <details data-aos="fade-up">
            <summary>🔒 Is my resume data secure?</summary>
            <p>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                style={{ display: 'inline-block', transformOrigin: '50% 50%' }}
              >
                <FaLock size={18} color="#4B5563" />
              </motion.span>
              {' '}Absolutely. We never share your data with third parties. Your privacy is our priority.
            </p>
          </details>
        </section>

        <section id="reviews">
          <h2 className="section-title" data-aos="fade-up">⭐ Reviews</h2>
          <div className="reviews">
            {['Ananya Sharma', 'Rohit Patel', 'Sneha Kulkarni'].map((name, idx) => (
              <motion.div
                key={idx}
                className="review"
                data-aos="fade-up"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                  style={{ display: 'inline-block', transformOrigin: '50% 50%' }}
                >
                  <FaStar size={18} color="#FBBF24" />
                </motion.span>
                <h4>{name}</h4>
                <p>
                  {name === 'Ananya Sharma' && "PrepVerse helped me crack my dream job with confidence. The mock interviews are just amazing!"}
                  {name === 'Rohit Patel' && "I love the coding challenges — they’re tough but prepare you for real interviews."}
                  {name === 'Sneha Kulkarni' && "I got my dream job thanks to PrepVerse."}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}

export default App;
