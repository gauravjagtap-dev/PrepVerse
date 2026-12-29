import React, { useState, useEffect } from 'react';
import AceEditor from 'react-ace';
import './CodingProblem.css';
import 'ace-builds/src-noconflict/mode-python';
import 'ace-builds/src-noconflict/mode-c_cpp';
import 'ace-builds/src-noconflict/mode-java';
import 'ace-builds/src-noconflict/theme-monokai';
import confetti from 'canvas-confetti';
import axios from 'axios';

export default function CodingProblem({ problemId, onBack }) {
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [verdict, setVerdict] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/problems/${problemId}`);
        setProblem(res.data);
      } catch (error) {
        console.error("Error fetching problem:", error);
      }
    };
    fetchProblem();
  }, [problemId]);

  useEffect(() => {
    if (language === 'python') {
      setCode('a, b = map(int, input().split())');
    } else if (language === 'cpp') {
      setCode(`#include<iostream>\nusing namespace std;\nint main() {\n  int a, b;\n  cin >> a >> b;\n  cout << a + b;\n  return 0;\n}`);
    } else if (language === 'java') {
      setCode(`import java.util.*;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int a = sc.nextInt();\n    int b = sc.nextInt();\n    System.out.println(a + b);\n  }\n}`);
    }
  }, [language]);

  const runCode = async () => {
    try {
      const res = await axios.post("http://localhost:4000/submit", {
        problemId,
        code,
        language,
      });

      const { verdict, output, expected } = res.data;
      setVerdict({ verdict, output, expected });

      if (verdict === "Success") {
        setShowSuccess(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (error) {
      console.error("Error running code:", error);
      setVerdict({ verdict: "Error", output: error.message, expected: "N/A" });
    }
  };

  if (!problem) return <div className="loading">Loading problem...</div>;

  return (

    <div className="problem-section">
      {showSuccess && <div className="success-toast">✅ Code ran successfully!</div>}

      <button onClick={onBack} className="back-button">← Back</button>

      <h2>{problem.title}</h2>
      <p>{problem.description}</p>

      <h4>Input Format</h4>
      <pre>{problem.inputFormat}</pre>

      <h4>Output Format</h4>
      <pre>{problem.outputFormat}</pre>

      <h4>Sample Input</h4>
      <pre>{problem.sampleInput}</pre>

      <h4>Sample Output</h4>
      <pre>{problem.sampleOutput}</pre>

      <div className="language-select">
        <label>Select Language: </label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>
      </div>

      <div className="editor-container">
        <AceEditor
          mode={
            language === 'python'
              ? 'python'
              : language === 'cpp'
              ? 'c_cpp'
              : 'java'
          }
          theme="monokai"
          value={code}
          onChange={setCode}
          width="100%"
          height="300px"
          fontSize={16}
          setOptions={{ showLineNumbers: true }}
        />
      </div>

      <button onClick={runCode} className="run-button">Run Code</button>

      {verdict && (
        <div className="verdict-box">
          <p>Verdict: <strong>{verdict.verdict}</strong></p>
          <p>Your Output: <pre>{verdict.output}</pre></p>
          <p>Expected Output: <pre>{verdict.expected}</pre></p>
        </div>
      )}
    </div>
  );
}
