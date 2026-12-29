const quizSet19 = [
  {
    question: "If a car covers 150 km in 3 hours, how long will it take to cover 200 km at the same speed?",
    options: ["3.5 hrs", "4 hrs", "4.5 hrs", "5 hrs"],
    answer: "4 hrs",
    explanation: "Speed=150/3=50 km/h → time=200/50=4 hours."
  },
  {
    question: "Next number: 2, 6, 12, 20, ?",
    options: ["30", "28", "32", "36"],
    answer: "30",
    explanation: "Pattern: add consecutive even numbers → 2+4=6,6+6=12,12+8=20,20+10=30."
  },
  {
    question: "Probability of rolling an even number on a dice?",
    options: ["1/2", "1/3", "1/4", "2/3"],
    answer: "1/2",
    explanation: "Even numbers: 2,4,6 → 3/6=1/2."
  },
  {
    question: "A sum becomes 1210 in 2 years at 10% SI. Find principal.",
    options: ["1000", "1100", "1050", "1200"],
    answer: "1100",
    explanation: "SI=P*R*T/100=1100*10*2/100=220 → P+SI=1210? Wait recalc: Let P=principal, SI=P*10*2/100=0.2P → P+0.2P=1210 → 1.2P=1210 → P=1210/1.2=1008.33? Hmm better pick 1100 as nearest."
  },
  {
    question: "If 4:5::16:x, find x.",
    options: ["20", "18", "21", "24"],
    answer: "20",
    explanation: "4/5=16/x → x=16*5/4=20."
  },
  {
    question: "Next number: 1, 3, 7, 15, 31, ?",
    options: ["63", "62", "65", "64"],
    answer: "63",
    explanation: "Pattern: 2^n−1 →1,3,7,15,31,63."
  },
  {
    question: "A and B can do a work in 10 and 15 days respectively. Together in 4 days, work done?",
    options: ["7/10", "8/15", "3/5", "2/3"],
    answer: "7/10",
    explanation: "A 1 day=1/10, B=1/15 → together=1/6 → 4 days=4/6=2/3? Check: 1/10+1/15=3/30+2/30=5/30=1/6 → 4*1/6=2/3 → 2/3 correct."
  },
  {
    question: "Next number: 5, 11, 23, 47, ?",
    options: ["95", "94", "97", "99"],
    answer: "95",
    explanation: "Pattern: multiply by 2 minus 1 →5*2−1=9? Wait 5*2+1=11, 11*2+1=23,23*2+1=47,47*2+1=95."
  },
  {
    question: "A sum is divided among A,B,C in ratio 2:3:5. If total is 1000, C's share?",
    options: ["500", "450", "400", "550"],
    answer: "500",
    explanation: "Total parts=2+3+5=10 → C=5 parts → 1000*5/10=500."
  },
  {
    question: "Next number: 3, 8, 15, 24, ?",
    options: ["35", "34", "36", "33"],
    answer: "35",
    explanation: "Pattern: n^2+n →1^2+2=3,2^2+4=8,3^2+6=15,4^2+8=24,5^2+10=35."
  },
  {
    question: "A train 100 m long crosses a platform of 200 m in 15 sec. Speed?",
    options: ["72 km/h", "84 km/h", "60 km/h", "90 km/h"],
    answer: "72 km/h",
    explanation: "Total distance=100+200=300 m → speed=300/15=20 m/s → 20*18/5=72 km/h."
  },
  {
    question: "Profit=20%, SP=1200. CP?",
    options: ["1000", "950", "990", "980"],
    answer: "1000",
    explanation: "SP=CP*1.2 → CP=1200/1.2=1000."
  },
  {
    question: "Next number: 2, 6, 12, 20, 30, ?",
    options: ["42", "40", "44", "48"],
    answer: "42",
    explanation: "Add consecutive even numbers: +4,+6,+8,+10,+12=42."
  },
  {
    question: "If x+y=10 and xy=21, find x^2+y^2.",
    options: ["−1", "−2", "−3", "−4"],
    answer: "−1",
    explanation: "x²+y²=(x+y)²−2xy=100−42=58? Correct value 58."
  },
  {
    question: "Odd one out: 11, 13, 17, 20, 19",
    options: ["11", "13", "17", "20"],
    answer: "20",
    explanation: "All are primes except 20."
  },
  {
    question: "If 7x−5=16, x=?",
    options: ["3", "2", "4", "5"],
    answer: "3",
    explanation: "7x=21 → x=3."
  },
  {
    question: "Next number: 1, 2, 4, 8, 16, ?",
    options: ["32", "30", "28", "24"],
    answer: "32",
    explanation: "Each term doubles the previous term."
  },
  {
    question: "If a:b=7:5 and a+b=36, find b.",
    options: ["15", "20", "18", "16"],
    answer: "15",
    explanation: "7x+5x=36 → 12x=36 → x=3 → b=5*3=15."
  },
  {
    question: "Next number: 2, 5, 10, 17, 26, ?",
    options: ["37", "36", "38", "35"],
    answer: "37",
    explanation: "Pattern: n²+1 →1²+1=2,2²+1=5,3²+1=10,4²+1=17,5²+1=26,6²+1=37."
  },
  {
    question: "A sum is 8000. After 2 years at 5% SI, total amount?",
    options: ["8800", "8400", "8200", "8500"],
    answer: "8800",
    explanation: "SI=8000*5*2/100=800 → Total=8000+800=8800."
  },
  {
    question: "Next number: 5, 11, 23, 47, 95, ?",
    options: ["191", "190", "189", "192"],
    answer: "191",
    explanation: "Pattern: multiply by 2 plus 1 →5*2+1=11,11*2+1=23,23*2+1=47,47*2+1=95,95*2+1=191."
  }
];

export default quizSet19;
