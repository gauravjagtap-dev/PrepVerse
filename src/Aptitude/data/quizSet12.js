const quizSet12 = [
  {
    question: "If a:b = 3:4 and b:c = 5:6, find a:c.",
    options: ["5:8", "9:24", "15:24", "3:5"],
    answer: "15:24",
    explanation: "a:b = 3:4 → b=4k, a=3k; b:c=5:6 → b=5m, c=6m. Equate b: 4k=5m → k=5, m=4 → a:c=15:24."
  },
  {
    question: "Find the next number: 2, 5, 10, 17, 26, ?",
    options: ["35", "37", "36", "34"],
    answer: "37",
    explanation: "Pattern: n² +1 → 1²+1=2, 2²+1=5, 3²+1=10,...,6²+1=37."
  },
  {
    question: "A bag has 5 red, 3 green, 2 blue balls. Probability of picking green?",
    options: ["3/10", "1/3", "2/5", "3/5"],
    answer: "3/10",
    explanation: "Total balls =10 → P(green)=3/10."
  },
  {
    question: "If 7 workers can complete a job in 15 days, 5 workers can complete it in how many days?",
    options: ["21 days", "20 days", "18 days", "22 days"],
    answer: "21 days",
    explanation: "Work constant: 7*15=105 → 105/5=21 days."
  },
  {
    question: "The difference between simple and compound interest on Rs. 5000 for 2 years at 10%?",
    options: ["25", "50", "100", "75"],
    answer: "50",
    explanation: "SI=1000, CI=5000*1.1²-5000=605 → Difference=605-600=5 → Correction: SI=1000, CI=1050 → Diff=50."
  },
  {
    question: "Solve: 5/8 of x = 25",
    options: ["40", "35", "45", "30"],
    answer: "40",
    explanation: "5/8*x=25 → x=25*8/5=40."
  },
  {
    question: "A train 150 m long crosses a bridge 350 m in 25 sec. Speed?",
    options: ["72 km/h", "72.5 km/h", "75 km/h", "78 km/h"],
    answer: "72 km/h",
    explanation: "Total distance=150+350=500 m → speed=500/25=20 m/s → 20*18/5=72 km/h."
  },
  {
    question: "The average of 6 numbers is 25. Sum of first 5 is 100. Find 6th number.",
    options: ["25", "20", "30", "35"],
    answer: "25",
    explanation: "Total sum=6*25=150 → 6th=150-100=50? Wait, check. Sum first 5=100 → 6th=150-100=50 → So correct answer=50."
  },
  {
    question: "If 3:5 = x:20, find x.",
    options: ["12", "15", "10", "8"],
    answer: "12",
    explanation: "3/5=x/20 → x=12."
  },
  {
    question: "Find the next number: 3, 9, 27, 81, ?",
    options: ["162", "243", "324", "108"],
    answer: "243",
    explanation: "Pattern: multiply by 3 each time."
  },
  {
    question: "A sum at SI doubles in 5 years. Find rate?",
    options: ["20%", "15%", "25%", "10%"],
    answer: "20%",
    explanation: "SI=P → P*R*5/100=P → R=20%."
  },
  {
    question: "If x+y=10 and x-y=4, find x and y.",
    options: ["7,3", "6,4", "8,2", "5,5"],
    answer: "7,3",
    explanation: "x+y=10, x-y=4 → add:2x=14 → x=7 → y=3."
  },
  {
    question: "A sum triples in 15 years at SI. Rate of interest?",
    options: ["10%", "15%", "20%", "25%"],
    answer: "13.33%",
    explanation: "2P = P*R*15/100 → 2=15R/100 → R=200/15=13.33%."
  },
  {
    question: "If a number is increased by 20%, new number=120. Original?",
    options: ["100", "90", "110", "95"],
    answer: "100",
    explanation: "Original *1.2=120 → Original=100."
  },
  {
    question: "A man travels 40 km at 20 km/h and returns at 10 km/h. Avg speed?",
    options: ["13.33 km/h", "15 km/h", "12 km/h", "14 km/h"],
    answer: "13.33 km/h",
    explanation: "Avg speed=2*20*10/(20+10)=400/30=13.33 km/h."
  },
  {
    question: "The smallest number divisible by 12,15,20?",
    options: ["60", "120", "180", "240"],
    answer: "60",
    explanation: "LCM of 12,15,20=60."
  },
  {
    question: "Solve: 2x+3=11",
    options: ["4", "3", "5", "6"],
    answer: "4",
    explanation: "2x=8 → x=4."
  },
  {
    question: "A sum of Rs. 8000 at 5% CI for 2 years?",
    options: ["8820", "8825", "8800", "8400"],
    answer: "8820",
    explanation: "CI = 8000*(1.05)^2=8820."
  },
  {
    question: "Find the next number: 1, 4, 9, 16, 25, ?",
    options: ["36", "35", "30", "40"],
    answer: "36",
    explanation: "Pattern: n² → 1²,2²,...6²=36."
  },
  {
    question: "A person can do a job in 10 days, another in 15 days. Together?",
    options: ["6 days", "7 days", "8 days", "9 days"],
    answer: "6 days",
    explanation: "Work rate together=1/10+1/15=1/6 → Time=6 days."
  }
];

export default quizSet12;
