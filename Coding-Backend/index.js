const express = require('express');
const cors = require('cors');
const bodyparser = require('body-parser');
const { CodingProblem, Submission } = require('./db');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyparser.json());

// ✅ Route 1: Get all problems
app.get('/problems', async (req, res) => {
  try {
    const problems = await CodingProblem.find();
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Route 2: Get one problem
app.get('/problems/:id', async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });
    res.json(problem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Route 3: Run code
app.post('/submit', async (req, res) => {
  const { problemId, code, language, userId } = req.body;

  if (!['python', 'cpp', 'java'].includes(language)) {
    return res.status(400).json({ error: 'Only Python, C++, and Java supported' });
  }

  try {
    const problem = await CodingProblem.findById(problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const testCase = problem.testCases[0];
    const input = testCase.input;
    const expected = testCase.expectedOutput.trim();

    const tempDir = path.join(__dirname, 'temp');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

    const filename = {
      python: 'temp.py',
      cpp: 'temp.cpp',
      java: 'Main.java',
    }[language];

    const filepath = path.join(tempDir, filename);
    fs.writeFileSync(filepath, code);

    // ---------- Run Code Based on Language ----------
    if (language === 'python') {
      runCode('python', [filepath]);
    }

    else if (language === 'cpp') {
      const execPath = path.join(tempDir, 'temp.out');
      const compile = spawn('g++', [filepath, '-o', execPath]);

      let compileErr = '';
      compile.stderr.on('data', (data) => {
        compileErr += data.toString();
      });

      compile.on('close', () => {
        if (compileErr) {
          return saveAndRespond('Error', compileErr);
        }
        runCode(execPath);
      });
    }

    else if (language === 'java') {
      const compile = spawn('javac', [filename], { cwd: tempDir });

      let compileErr = '';
      compile.stderr.on('data', (data) => {
        compileErr += data.toString();
      });

      compile.on('close', () => {
        if (compileErr) {
          return saveAndRespond('Error', compileErr);
        }
        runCode('java', ['Main'], tempDir);
      });
    }

    // ---------- Code Execution Helper ----------
    function runCode(command, args = [], cwd = undefined) {
      const run = spawn(command, args, { cwd });

      let output = '';
      let error = '';

      run.stdin.write(input);
      run.stdin.end();

      run.stdout.on('data', (data) => {
        output += data.toString();
      });

      run.stderr.on('data', (data) => {
        error += data.toString();
      });

      run.on('close', () => {
        if (error) return saveAndRespond('Error', error);
        const trimmed = output.trim();
        const verdict = trimmed === expected ? 'Passed' : 'Failed';
        saveAndRespond(verdict, trimmed);
      });
    }

    // ---------- Save to DB + Respond ----------
    function saveAndRespond(verdict, output) {
      const submission = new Submission({
        userId,
        problemId,
        code,
        language,
        verdict,
        output,
      });
      submission.save();
      res.json({ verdict, output, expected });
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Start server
app.listen(4000, () => {
  console.log('🚀 Server running at http://localhost:4000');
});
