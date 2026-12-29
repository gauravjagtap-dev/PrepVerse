import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './HomePage/Hero';
import SecondPage from './Login Page/SecondPage';
import About from './HomePage/AboutUs';
import ContactUs from './HomePage/ContactUs';
import Feedback from './HomePage/Feedback';
import ThirdPage from './Dashboard/ThirdPage';
import Aptitude from './Aptitude/components/Aptitude';
import QuizPage from './Aptitude/pages/QuizPage';
import Result from './Aptitude/components/Result';
import Codes from './Coding Problems/Codes';
import Chatbot from './Chatbot/Chat';
import InterviewPage from './Chatbot/InterviewPage';
import InterviewResult from './Chatbot/InterviewResult';
import Resume from './ResumeAnalyzer/Resume'
import './App.css';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/hero" element={<Hero />} />
         <Route path="/about" element={<About/>} />
         <Route path="/contact" element={<ContactUs />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/login" element={<SecondPage />} />
        <Route path="/dashboard" element={<ThirdPage />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/quiz/:setId" element={<QuizPage />} />
        <Route path="/result" element={<Result />} />
        <Route path="/code" element={<Codes/>} />
        <Route path="/chat" element={<Chatbot />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/r" element={<InterviewResult />} />
        <Route path="/resume" element={<Resume/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
