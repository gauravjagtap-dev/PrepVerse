const mongoose = require('mongoose');
const { CodingProblem } = require('./db'); // Adjust if path differs

mongoose.connect('mongodb://localhost:27017/codddeee', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const sampleProblems = [
  // 1️⃣ Sum of Two Numbers
  {
    title: 'Sum of Two Numbers',
    description: 'Given two numbers, output their sum.',
    inputFormat: 'Two integers separated by space.',
    outputFormat: 'Single integer.',
    sampleInput: '2 3',
    sampleOutput: '5',
    testCases: [
      { input: '2 3', expectedOutput: '5' },
      { input: '10 20', expectedOutput: '30' },
      { input: '-5 8', expectedOutput: '3' },
      { input: '1000 999', expectedOutput: '1999' }
    ],
  },
  // 2️⃣ Multiply Two Numbers
  {
    title: 'Multiply Two Numbers',
    description: 'Given two numbers, output their product.',
    inputFormat: 'Two integers separated by space.',
    outputFormat: 'Single integer.',
    sampleInput: '4 5',
    sampleOutput: '20',
    testCases: [
      { input: '4 5', expectedOutput: '20' },
      { input: '6 7', expectedOutput: '42' },
      { input: '-3 9', expectedOutput: '-27' },
      { input: '15 0', expectedOutput: '0' }
    ],
  },
  // 3️⃣ Factorial of a Number
  {
    title: 'Factorial of a Number',
    description: 'Given an integer N, compute N! (factorial of N).',
    inputFormat: 'Single integer N (0 <= N <= 12).',
    outputFormat: 'Factorial of N.',
    sampleInput: '5',
    sampleOutput: '120',
    testCases: [
      { input: '0', expectedOutput: '1' },
      { input: '1', expectedOutput: '1' },
      { input: '6', expectedOutput: '720' },
      { input: '10', expectedOutput: '3628800' }
    ],
  },
  // 4️⃣ Reverse Digits of a Number
  {
    title: 'Reverse Digits of a Number',
    description: 'Given an integer, reverse its digits.',
    inputFormat: 'Single integer (can be negative).',
    outputFormat: 'Reversed integer.',
    sampleInput: '1234',
    sampleOutput: '4321',
    testCases: [
      { input: '123', expectedOutput: '321' },
      { input: '-456', expectedOutput: '-654' },
      { input: '1000', expectedOutput: '1' },
      { input: '9087', expectedOutput: '7809' }
    ],
  },
  // 5️⃣ Sum of Digits
  {
    title: 'Sum of Digits',
    description: 'Given an integer, output the sum of its digits.',
    inputFormat: 'Single integer (can be negative).',
    outputFormat: 'Sum of digits as integer.',
    sampleInput: '1234',
    sampleOutput: '10',
    testCases: [
      { input: '123', expectedOutput: '6' },
      { input: '-456', expectedOutput: '15' },
      { input: '9999', expectedOutput: '36' },
      { input: '1010', expectedOutput: '2' }
    ],
  },
  // 6️⃣ Greatest Common Divisor
  {
    title: 'Greatest Common Divisor',
    description: 'Given two integers, find their GCD.',
    inputFormat: 'Two integers separated by space.',
    outputFormat: 'GCD as integer.',
    sampleInput: '54 24',
    sampleOutput: '6',
    testCases: [
      { input: '48 18', expectedOutput: '6' },
      { input: '101 10', expectedOutput: '1' },
      { input: '56 98', expectedOutput: '14' },
      { input: '270 192', expectedOutput: '6' }
    ],
  },
  // 7️⃣ Count Words in a Sentence
  {
    title: 'Count Words in a Sentence',
    description: 'Given a sentence, count how many words it has.',
    inputFormat: 'A single sentence.',
    outputFormat: 'Number of words.',
    sampleInput: 'Hello world',
    sampleOutput: '2',
    testCases: [
      { input: 'I love programming', expectedOutput: '3' },
      { input: '  Multiple   spaces here  ', expectedOutput: '3' },
      { input: 'OneWord', expectedOutput: '1' },
      { input: 'This is a test case', expectedOutput: '5' }
    ],
  },
  // 8️⃣ Find Maximum in an Array
  {
    title: 'Find Maximum in an Array',
    description: 'Given a list of integers, find the maximum value.',
    inputFormat: 'Space-separated integers.',
    outputFormat: 'Maximum integer.',
    sampleInput: '1 2 3 4 5',
    sampleOutput: '5',
    testCases: [
      { input: '10 20 30 40 50', expectedOutput: '50' },
      { input: '-5 -1 -9 -2', expectedOutput: '-1' },
      { input: '100', expectedOutput: '100' },
      { input: '0 0 0 0', expectedOutput: '0' }
    ],
  },
  // 9️⃣ Celsius to Fahrenheit
  {
    title: 'Celsius to Fahrenheit',
    description: 'Convert a given temperature from Celsius to Fahrenheit.',
    inputFormat: 'A single floating-point number (Celsius).',
    outputFormat: 'Temperature in Fahrenheit rounded to 2 decimal places.',
    sampleInput: '0',
    sampleOutput: '32.00',
    testCases: [
      { input: '100', expectedOutput: '212.00' },
      { input: '-40', expectedOutput: '-40.00' },
      { input: '37', expectedOutput: '98.60' },
      { input: '25', expectedOutput: '77.00' }
    ],
  },
  // 🔟 Sum of Even Numbers in Range
  {
    title: 'Sum of Even Numbers in Range',
    description: 'Given two integers L and R, find the sum of even numbers between L and R (inclusive).',
    inputFormat: 'Two integers L and R.',
    outputFormat: 'Sum as integer.',
    sampleInput: '1 10',
    sampleOutput: '30',
    testCases: [
      { input: '1 5', expectedOutput: '6' },
      { input: '2 8', expectedOutput: '20' },
      { input: '10 20', expectedOutput: '90' },
      { input: '0 0', expectedOutput: '0' }
    ],
  }
];

CodingProblem.insertMany(sampleProblems)
  .then(() => {
    console.log('✅ 10 strong sample problems inserted!');
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error(err);
    mongoose.connection.close();
  });
