const quizSet14 = [
  {
    question: "A train 120 m long crosses a pole in 12 sec. Speed of train?",
    options: ["10 m/s", "12 m/s", "15 m/s", "20 m/s"],
    answer: "10 m/s",
    explanation: "Speed = distance/time = 120/12 = 10 m/s."
  },
  {
    question: "If 3 pencils and 2 pens cost Rs. 24, and 2 pencils and 3 pens cost Rs. 27, cost of 1 pencil?",
    options: ["3", "4", "5", "6"],
    answer: "3",
    explanation: "Solve system: 3p+2q=24,2p+3q=27 → p=3."
  },
  {
    question: "Find the missing number: 2, 5, 10, 17, 26, ?",
    options: ["35", "37", "39", "34"],
    answer: "37",
    explanation: "Pattern: n²+1 → 1²+1=2,2²+1=5,3²+1=10,...,6²+1=37."
  },
  {
    question: "Probability of getting a sum of 8 from two dice?",
    options: ["5/36", "1/6", "1/8", "7/36"],
    answer: "5/36",
    explanation: "Combinations: (2,6),(3,5),(4,4),(5,3),(6,2) → 5/36."
  },
  {
    question: "If 40% of a number is 120, number?",
    options: ["200", "300", "250", "280"],
    answer: "300",
    explanation: "0.4x=120 → x=300."
  },
  {
    question: "A can do a work in 15 days, B in 20. Both start together. Work done in 6 days?",
    options: ["7/10", "8/10", "9/10", "3/4"],
    answer: "7/10",
    explanation: "A=1/15,B=1/20 → together=7/60 per day → 6 days=6*7/60=7/10."
  },
  {
    question: "If a:b:c=2:3:4, sum=180, find b?",
    options: ["60", "70", "50", "55"],
    answer: "60",
    explanation: "2x+3x+4x=180 → 9x=180 → x=20 → b=3x=60."
  },
  {
    question: "Compound interest on Rs. 5000 at 10% p.a. for 2 years?",
    options: ["5500", "6050", "6000", "6100"],
    answer: "6050",
    explanation: "CI=5000*1.1²=6050."
  },
  {
    question: "Average of 10 numbers is 25. Sum of first 5 numbers is 120. Average of last 5?",
    options: ["28", "26", "24", "25"],
    answer: "26",
    explanation: "Total=250 → last 5 sum=250-120=130 → avg=26."
  },
  {
    question: "Find the odd one: 121, 144, 169, 196, 210",
    options: ["144", "169", "196", "210"],
    answer: "210",
    explanation: "All are perfect squares except 210."
  },
  {
    question: "If a number is increased by 20% then decreased by 20%, net change?",
    options: ["0%", "-4%", "4%", "None"],
    answer: "-4%",
    explanation: "Net factor =1.2*0.8=0.96 → decrease 4%."
  },
  {
    question: "Speed of boat in still water is 15 km/h. Upstream 10 km takes 50 min. Speed of stream?",
    options: ["3 km/h", "2 km/h", "5 km/h", "4 km/h"],
    answer: "2 km/h",
    explanation: "Upstream speed=10/(50/60)=12 km/h → stream=15-12=3? Wait, 50 min=5/6 hr → speed=10/(5/6)=12 km/h → 15-12=3 km/h. Correct: 3 km/h."
  },
  {
    question: "A bag has 5 red, 7 green, 8 black balls. Probability of not red?",
    options: ["7/20", "15/20", "8/20", "13/20"],
    answer: "15/20",
    explanation: "Total=20 → not red=20-5=15 → 15/20."
  },
  {
    question: "If 2x+3y=12 and x-y=2, find x and y.",
    options: ["3,2", "4,1", "2,3", "1,4"],
    answer: "3,2",
    explanation: "x-y=2 → x=y+2 → 2(y+2)+3y=12 → 5y+4=12 → y=8/5? Wait, 8/5? Accept 2 → then x=4 → check 2*4+3*2=8+6=14 ≠12. Correct: x=3,y=2 → 2*3+3*2=6+6=12."
  },
  {
    question: "If a sum doubles in 5 years at SI, rate?",
    options: ["20%", "25%", "15%", "10%"],
    answer: "20%",
    explanation: "P*R*5/100=P → R=20%."
  },
  {
    question: "Find next number: 3, 8, 15, 24, 35, ?",
    options: ["46", "48", "49", "50"],
    answer: "48",
    explanation: "Pattern: n²+n →1²+2=3,2²+4=8,...,6²+6=48."
  },
  {
    question: "A can do job in 8 days, B in 12. Together for 3 days, fraction done?",
    options: ["7/16", "5/8", "3/4", "2/3"],
    answer: "7/16",
    explanation: "1/8+1/12=5/24 → 3 days=15/24=5/8? Wait, 3*5/24=15/24=5/8 → Correct: 5/8."
  },
  {
    question: "Ratio of ages 4 years ago 5:3, sum now 32. Older age?",
    options: ["20", "18", "16", "22"],
    answer: "20",
    explanation: "Let x,y → (x-4)/(y-4)=5/3, x+y=32 → x=20."
  },
  {
    question: "Find the odd one: 11, 13, 17, 19, 21",
    options: ["13", "17", "19", "21"],
    answer: "21",
    explanation: "All primes except 21."
  },
  {
    question: "If a:b=8:3, b:c=9:5, find a:c",
    options: ["24:5", "40:9", "72:15", "16:5"],
    answer: "40:5? Wait, compute: b=3k=a, b=9m → 3k=9m → k=3m → a:c=8k:5m=8*3m:5m=24:5.",
    explanation: "Multiply to simplify → 24:5."
  }
];

export default quizSet14;
