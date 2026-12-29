import React, { useState, useEffect } from 'react';
import './BookLogin.css';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaBookOpen, FaLock, FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function BookLogin() {
  const [mode, setMode] = useState('login');
  const [successMessage, setSuccessMessage] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = mode === 'signup'
      ? 'http://localhost:5001/api/auth/signup'
      : 'http://localhost:5001/api/auth/login';

    const payload = mode === 'signup'
      ? { name, email, password }
      : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        if (data.token) {
          localStorage.setItem('token', data.token);
        }

        if (mode === 'signup') {
          setSuccessMessage('🎉 User signed up successfully!');
        } else {
          setSuccessMessage('✅ Logged in successfully!');
        }

        setTimeout(() => {
          setSuccessMessage('');
          navigate('/dashboard'); // ✅ Redirect after 1 second
        }, 1000);
      } else {
        console.log(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Google OAuth token detection
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      localStorage.setItem('token', token);
      setSuccessMessage('✅ Logged in with Google!');
      window.history.replaceState({}, document.title, '/');

      setTimeout(() => {
        setSuccessMessage('');
        navigate('/dashboard'); // ✅ Redirect to dashboard
      }, 1000);
    }
  }, [navigate]);

  return (
    <>
      {successMessage && (
        <motion.div
          className="success-toast"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5 }}
        >
          {successMessage}
        </motion.div>
      )}

      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-left">
            <div className="icon">
              <FaBookOpen size={50} />
            </div>

            <h1>PrepVerse</h1>
            <p className="tagline">Where knowledge meets success.</p>

            <motion.div
              className="icon"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <FaStar size={24} />
            </motion.div>

            <div className="side-graphic"></div>
          </div>

          <div className="auth-right">
            <div className="toggle">
              <button
                className={mode === 'login' ? 'active' : ''}
                onClick={() => setMode('login')}
              >
                Login
              </button>
              <button
                className={mode === 'signup' ? 'active' : ''}
                onClick={() => setMode('signup')}
              >
                Sign Up
              </button>
            </div>

            <motion.form
              key={mode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="form"
              onSubmit={handleSubmit}
            >
              {mode === 'signup' && (
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="submit" className="main-btn">
                <FaLock style={{ marginRight: 6 }} />
                {mode === 'login' ? 'Login' : 'Sign Up'}
              </button>
              <div className="divider">or</div>
              <button
                type="button"
                className="google-btn"
                onClick={() =>
                  (window.location.href = 'http://localhost:5001/api/auth/google')
                }
              >
                <FcGoogle size={20} /> Continue with Google
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </>
  );
}
