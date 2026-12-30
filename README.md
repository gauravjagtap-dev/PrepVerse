# Prepverse 🚀
### Your All-in-One Placement Preparation Platform

Prepverse is a web-based placement preparation platform designed to help students prepare for technical interviews, coding assessments, aptitude tests, and resume screening through a single interface.

It combines AI-powered interview evaluation, coding practice, resume analysis, and aptitude preparation into one platform.

## ✨ Features

### 1. AI Mock Interview
- Role-based interview question selection.
- Interactive mock interview experience.
- Saves interview responses and session details.
- AI-powered evaluation using Google Gemini.
- Comprehensive SWOT analysis:
  - Strengths
  - Weaknesses
  - Opportunities
  - Threats
- Personalized performance feedback.

### 2. Coding Practice
- Programming questions for practice.
- Integrated code editor.
- Supports C++, Java, and Python.
- Executes submitted code against predefined test cases.
- Displays Passed or Failed verdicts.
- Stores coding submissions in MongoDB.

*Current implementation evaluates the first configured test case for each problem.*

### 3. AI Resume Analyzer
- Resume PDF upload.
- AI-powered resume analysis using Google Gemini.
- ATS readiness score.
- Resume strengths and weaknesses.
- Missing keywords and skills identification.
- Formatting and section-completeness evaluation.
- Actionable improvement suggestions.
- ATS-friendly rewrite recommendations.

### 4. Aptitude Practice
- Multiple-choice aptitude questions.
- Interactive question practice.
- Automatic score calculation.
- No countdown timer currently implemented.

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript
- React Router
- Tailwind CSS
- Bootstrap
- Framer Motion
- Three.js / React Three Fiber
- Axios
- Recharts
- MediaPipe

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### AI Integration
- Google Gemini API
- Gemini 2.5 Flash — Interview evaluation
- Gemini 2.0 Flash — Resume analysis

### Authentication
- JSON Web Tokens (JWT)
- Passport.js
- Google OAuth 2.0
- bcryptjs
- Express Session

### Code Execution
- C++ (g++)
- Java (javac / java)
- Python

## 🏗️ Project Architecture

Prepverse uses a React frontend supported by four separate Express.js backend services.

| Service | Responsibility |
|---|---|
| Chatbot-Backend | Interview questions, answer storage and AI evaluation |
| Coding-Backend | Coding problems, code execution and submission evaluation |
| Login-Backend | User registration, login and Google OAuth |
| Resume-Backend | Resume upload and AI-powered analysis |

MongoDB is used by the Chatbot, Coding, and Login backends based on the verified implementation. MongoDB usage in the Resume backend has not been established.

## 📁 Project Structure

The project is organized into a frontend and four feature-specific backend services:

```text
Prepverse/
│
├── frontend/
│
├── Chatbot-Backend/
│
├── Coding-Backend/
│
├── Login-Backend/
│
├── Resume-Backend/
│
└── README.md
```

*Folder names are illustrative; adjust them to match the actual repository structure.*

## ⚙️ Project Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Git
- Python
- Java JDK
- GCC / G++ compiler
- Required API credentials for AI features

### Installation

Clone the repository:

```bash
git clone https://github.com/gauravjagtap-dev/Prepverse.git
cd Prepverse
```

Install dependencies separately in the frontend and each backend directory:

```bash
npm install
```

Configure the required environment variables in the respective backend `.env` files before starting the services.

Start each service using its configured start script. Refer to its `package.json` and server configuration for the appropriate command and port.

**Note:** Detailed environment-variable templates and exact startup commands will be added after verifying each service's configuration.

## 🚧 Current Project Status

- Frontend and backend modules are implemented.
- Basic coding execution and test-case evaluation are implemented.
- AI-powered interview and resume analysis are implemented.
- The project currently runs locally.
- Public deployment is not yet available.

## 🔮 Future Improvements

- Secure sandboxed code execution.
- Support for multiple test cases per submission.
- Execution time and memory limits.
- Improved authentication and session security.
- More aptitude questions and timed assessments.
- Deployment of frontend and backend services.

## 👨‍💻 Developer

**Gaurav Jagtap**

Computer Engineering Student | Aspiring Software Developer

- GitHub: https://github.com/gauravjagtap-dev
- LinkedIn: https://www.linkedin.com/in/gaurav-jagtap-27b527408/

---

*Prepverse — Prepare smarter. Practice better. Perform confidently.*