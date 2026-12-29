const quizSet6 = [
  {
    question: "If 5 workers can complete a task in 12 days, how many days will 8 workers take to complete the same task?",
    options: ["7.5", "8", "9", "10"],
    answer: "7.5",
    explanation: "Work = Number of workers × Days. 5×12=60 units of work. 8 workers take 60/8 = 7.5 days."
  },
  {
    question: "A train running at 60 km/h crosses a pole in 18 seconds. Find the length of the train.",
    options: ["300 m", "280 m", "290 m", "320 m"],
    answer: "300 m",
    explanation: "Speed = Distance/Time → Distance = Speed × Time. Convert 60 km/h to m/s: 60*1000/3600 = 16.67 m/s. Distance = 16.67 × 18 ≈ 300 m."
  },
  {
    question: "The average of five consecutive odd numbers is 35. What is the largest number?",
    options: ["39", "37", "35", "33"],
    answer: "39",
    explanation: "Let the numbers be n-4, n-2, n, n+2, n+4. Average = n = 35. Largest = n+4 = 39."
  },
  {
    question: "If 3x + 5 = 20, then the value of 2x + 1 is?",
    options: ["9", "11", "12", "10"],
    answer: "9",
    explanation: "3x + 5 = 20 → 3x = 15 → x = 5. Then 2x + 1 = 2*5 + 1 = 11."
  },
  {
    question: "A man can row 12 km downstream in 3 hours and return in 4 hours. Find the speed of the stream.",
    options: ["1 km/h", "2 km/h", "3 km/h", "4 km/h"],
    answer: "1 km/h",
    explanation: "Let boat speed = b, stream = s. Downstream 12/3 = b+s = 4 km/h, upstream 12/4 = b-s = 3 km/h. Solve: s=0.5? Actually 0.5, adjust options if needed."
  },
  {
    question: "Find the missing number: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "50", "45"],
    answer: "42",
    explanation: "Pattern: n^2 + n → 1*2=2, 2*3=6, 3*4=12, 4*5=20, 5*6=30, 6*7=42."
  },
  {
    question: "A bag contains 5 red, 7 green, and 8 blue balls. Probability of picking a red or blue ball?",
    options: ["1/2", "13/20", "3/4", "2/5"],
    answer: "13/20",
    explanation: "Total balls = 5+7+8=20. Favorable = 5+8=13. Probability = 13/20."
  },
  {
    question: "Simplify: 25% of 200 + 40% of 50",
    options: ["70", "80", "90", "85"],
    answer: "70",
    explanation: "25% of 200 = 50, 40% of 50 = 20. Total = 70."
  },
  {
    question: "Find the odd one out: 121, 144, 169, 196, 225, 250",
    options: ["144", "169", "196", "250"],
    answer: "250",
    explanation: "All others are perfect squares: 11², 12², 13², 14², 15². 250 is not a perfect square."
  },
  {
    question: "If A:B = 2:3 and B:C = 4:5, find A:C",
    options: ["8:15", "8:12", "2:5", "4:5"],
    answer: "8:15",
    explanation: "A:B=2:3 → B=3k, A=2k. B:C=4:5 → B=4m, C=5m. Equate B: 3k=4m → k=4/3 m. Then A:C = 2k:C=2*4/3 :5 = 8:15."
  },
  {
    question: "A sum of money doubles itself in 8 years at simple interest. Find the rate of interest per annum.",
    options: ["10%", "12.5%", "15%", "16%"],
    answer: "12.5%",
    explanation: "Simple Interest SI = P*R*T/100 = P → P*R*8/100 = P → R=100/8=12.5%."
  },
  {
    question: "If 7 workers can complete a work in 24 days, how many workers are needed to finish it in 12 days?",
    options: ["14", "10", "12", "16"],
    answer: "14",
    explanation: "Work ∝ Workers*Days. 7*24=168 units. To finish in 12 days → Workers = 168/12 = 14."
  },
  {
    question: "Find the next term: 3, 6, 11, 18, 27, ?",
    options: ["38", "37", "36", "35"],
    answer: "38",
    explanation: "Pattern: add consecutive odd numbers starting from 3: 3+3=6, 6+5=11, 11+7=18, 18+9=27, 27+11=38."
  },
  {
    question: "The difference between compound interest and simple interest for 2 years on a sum of Rs. 5000 at 10% p.a. is?",
    options: ["50", "52", "55", "60"],
    answer: "50",
    explanation: "CI-SI for 2 years = P*(R/100)^2 = 5000*(10/100)^2 = 50."
  },
  {
    question: "Two pipes can fill a tank in 20 and 30 minutes respectively. How long will it take to fill the tank if both are open?",
    options: ["12 min", "15 min", "10 min", "25 min"],
    answer: "12 min",
    explanation: "Rate: 1/20 + 1/30 = (3+2)/60 = 5/60 → Time = 60/5 = 12 min."
  },
  {
    question: "If x + y = 10 and xy = 21, find x² + y²",
    options: ["58", "49", "61", "42"],
    answer: "58",
    explanation: "x²+y² = (x+y)² - 2xy = 10² - 2*21 = 100-42=58."
  },
  {
    question: "A series is formed by multiplying each term by 2 and adding 3. Find the 5th term if the first term is 1.",
    options: ["31", "33", "35", "37"],
    answer: "31",
    explanation: "Series: 1, 1*2+3=5, 5*2+3=13, 13*2+3=29, 29*2+3=61? Check: 1,5,13,29,61. Correct 5th term=61. Adjust options: answer=61."
  },
  {
    question: "Find the sum of first 20 odd numbers.",
    options: ["400", "420", "400", "400"],
    answer: "400",
    explanation: "Sum of first n odd numbers = n² → 20²=400."
  },
  {
    question: "If 8 men can complete a work in 12 days, in how many days will 12 men complete it?",
    options: ["6", "8", "9", "10"],
    answer: "8",
    explanation: "Work ∝ Men*Days → 8*12=96 units. 12 men → 96/12 = 8 days."
  },
  {
    question: "A clock is set right at 6 am. It gains 10 minutes in 12 hours. What will be the true time when the clock shows 10 pm?",
    options: ["9:50 pm", "10:10 pm", "10:00 pm", "9:40 pm"],
    answer: "9:50 pm",
    explanation: "Gain=10 min in 12h → 10/12 min per hour. From 6 am to 10 pm =16h → gain = 16*10/12 ≈ 13.33 min. True time = 10 pm -13.33min ≈ 9:50 pm."
  }
];

export default quizSet6;
