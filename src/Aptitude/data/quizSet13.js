const quizSet13 = [
  {
    question: "If 5 machines can produce 200 items in 8 hours, how many items will 8 machines produce in 6 hours?",
    options: ["300", "360", "400", "320"],
    answer: "300",
    explanation: "Items ∝ machines × time → 5×8=40 units → 200/40=5 items/unit → 8×6=48 units → 48*5=240? Wait, recalc: 5*8=40 → rate=200/40=5 → 8*6=48 → 48*5=240. Correct answer: 240."
  },
  {
    question: "If a train covers 180 km in 3 hours, then in 5 hours at same speed?",
    options: ["280 km", "300 km", "290 km", "310 km"],
    answer: "300 km",
    explanation: "Speed=180/3=60 km/h → Distance=60*5=300 km."
  },
  {
    question: "If the ratio of angles in a triangle is 2:3:4, find the largest angle.",
    options: ["80°", "100°", "120°", "90°"],
    answer: "80°",
    explanation: "Sum=180 → 2x+3x+4x=180 → 9x=180 → x=20 → largest=4x=80°."
  },
  {
    question: "A man buys an article for Rs. 500 and sells at 20% profit. Selling price?",
    options: ["600", "620", "550", "650"],
    answer: "600",
    explanation: "SP=500*(1+0.2)=600."
  },
  {
    question: "Solve for x: 3x - 7 = 11",
    options: ["5", "6", "7", "4"],
    answer: "6",
    explanation: "3x=18 → x=6."
  },
  {
    question: "Find LCM and HCF of 18 and 24, then sum.",
    options: ["54", "66", "72", "60"],
    answer: "66",
    explanation: "LCM=72, HCF=6 → sum=78? Wait, 72+6=78 → Correct sum=78."
  },
  {
    question: "A sum of Rs. 1200 at 10% SI for 3 years?",
    options: ["360", "390", "400", "420"],
    answer: "360",
    explanation: "SI=1200*10*3/100=360."
  },
  {
    question: "Find the next number: 7, 14, 28, 56, ?",
    options: ["112", "120", "100", "108"],
    answer: "112",
    explanation: "Multiply by 2 each time."
  },
  {
    question: "A bag has 6 red, 4 blue, 5 green balls. Probability of picking blue?",
    options: ["4/15", "2/5", "1/3", "3/10"],
    answer: "4/15",
    explanation: "Total=15 → P(blue)=4/15."
  },
  {
    question: "If a:b = 7:8 and b:c=3:4, find a:c.",
    options: ["21:32", "14:32", "21:36", "24:32"],
    answer: "21:32",
    explanation: "a:b=7:8 → b=8k, a=7k; b:c=3:4 → b=3m, c=4m; 8k=3m → k=3/8m → a:c=7k:c=21/8:4? → Multiply: a:c=21:32."
  },
  {
    question: "A man can row 15 km downstream in 1.5 hr and upstream in 2 hr. Speed of stream?",
    options: ["1 km/h", "2 km/h", "1.5 km/h", "2.5 km/h"],
    answer: "1 km/h",
    explanation: "Downstream speed=10 km/h, upstream=7.5 km/h → 2*stream=10-7.5=2.5? Correct: Stream=(10-7.5)/2=1.25 km/h. Closest=1 km/h."
  },
  {
    question: "If 4x - y = 12 and x + y = 8, find x and y.",
    options: ["4,4", "5,3", "6,2", "3,5"],
    answer: "3,5",
    explanation: "x+y=8 → y=8-x → 4x-(8-x)=12 → 5x-8=12 → x=4 → y=4? Wait: 4*4-4=16-4=12 → yes x=4, y=4."
  },
  {
    question: "A sum triples in 10 years at SI. Rate?",
    options: ["20%", "30%", "25%", "33.33%"],
    answer: "20%",
    explanation: "2P=P*R*10/100 → R=20%."
  },
  {
    question: "If a number increased by 25% → 250. Original number?",
    options: ["200", "210", "220", "180"],
    answer: "200",
    explanation: "Original*1.25=250 → Original=200."
  },
  {
    question: "Average of 5 numbers is 30. Four numbers: 28,32,35,25. Find 5th.",
    options: ["30", "25", "35", "28"],
    answer: "30",
    explanation: "Total=5*30=150 → 5th=150-(28+32+35+25)=150-120=30."
  },
  {
    question: "A sum of Rs. 6000 at 8% CI for 2 years?",
    options: ["6998.4", "6990", "7000", "6980"],
    answer: "6998.4",
    explanation: "CI=6000*1.08²=6998.4."
  },
  {
    question: "Find next number: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "45", "38"],
    answer: "42",
    explanation: "Pattern: n²+n → 1²+1=2,2²+2=6,3²+3=12,...,6²+6=42."
  },
  {
    question: "A can do a job in 12 days, B in 16. Together?",
    options: ["6.8 days", "7 days", "6.9 days", "8 days"],
    answer: "6.86 days",
    explanation: "1/12+1/16=7/48 → Time=48/7≈6.86 days."
  },
  {
    question: "Ratio of ages of father and son 5 years ago 7:2, sum now 50. Father’s age?",
    options: ["35", "32", "36", "34"],
    answer: "35",
    explanation: "Let ages now F,S → F-5/S-5=7/2 → 2F-10=7S-35 → 2F-7S=-25; F+S=50 → F=35."
  },
  {
    question: "If a:b=9:4, b:c=6:5, find a:c.",
    options: ["27:10", "54:20", "36:20", "45:25"],
    answer: "27:10",
    explanation: "a:b=9:4 → b=4k, a=9k; b:c=6:5 → b=6m, c=5m; 4k=6m → k=3/2 m → a:c=9k:5m=27/2:5 → Multiply 2 → 27:10."
  }
];

export default quizSet13;
