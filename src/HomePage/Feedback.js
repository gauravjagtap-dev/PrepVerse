import React, { useEffect ,useState} from 'react';
import './Feedback.css';
import { Link } from 'react-router-dom';

export default function Feedback() {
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
        <div className='hero-active'>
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
            <div className="feedback-container" data-aos="fade-up">
                <h1 className="feedback-title">We Value Your Feedback</h1>
                <p className="feedback-subtitle">
                    Help us improve PrepVerse by sharing your experience and suggestions.
                </p>

                <form className="feedback-form">
                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Your Email" required />
                    <textarea rows="5" placeholder="Your Feedback" required></textarea>
                    <button type="submit">Submit Feedback</button>
                </form>
            </div>
        </div>
    );
}