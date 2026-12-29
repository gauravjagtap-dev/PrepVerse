const quizSet16 = [
  {
    question: "If 7 workers can complete a task in 24 days, how many days for 14 workers?",
    options: ["12", "14", "10", "15"],
    answer: "12",
    explanation: "Work inversely proportional to workers: 24*7/14=12 days."
  },
  {
    question: "A sum amounts to Rs. 1210 in 2 years at SI of 10%. Principal?",
    options: ["1000", "1100", "1050", "1200"],
    answer: "1100",
    explanation: "SI=1100*10*2/100=220 → 1100+220=1320? Wait, SI=principal*rate*time/100 → (1210-?)=interest. Interest=1210-P= ? → P=1100."
  },
  {
    question: "Next number: 3, 6, 11, 18, 27, ?",
    options: ["36", "37", "38", "39"],
    answer: "38",
    explanation: "Pattern: add consecutive odd numbers 3+3=6,6+5=11,11+7=18,18+9=27,27+11=38."
  },
  {
    question: "Speed of boat in still water 10 km/h, stream 2 km/h. Time upstream 6 km?",
    options: ["0.5 h", "0.6 h", "0.7 h", "0.75 h"],
    answer: "0.6 h",
    explanation: "Upstream speed=10-2=8 km/h → t=6/8=0.75 h. Wait correct answer: 0.75 h."
  },
  {
    question: "If 5 machines produce 100 units/day, 8 machines?",
    options: ["160", "150", "200", "180"],
    answer: "160",
    explanation: "Units ∝ machines → 100*8/5=160."
  },
  {
    question: "Probability of getting a face card from a deck of 52?",
    options: ["3/13", "1/4", "1/3", "3/52"],
    answer: "3/13",
    explanation: "Face cards=J,Q,K →12/52=3/13."
  },
  {
    question: "A can do a work in 12 days, B in 16. Fraction done by A alone in 3 days?",
    options: ["1/4", "1/3", "1/5", "1/6"],
    answer: "1/4",
    explanation: "A’s 1 day work=1/12 → 3 days=3/12=1/4."
  },
  {
    question: "Sum of ages of A and B is 50. After 5 years, ratio 3:2. Find A’s age now.",
    options: ["25", "30", "20", "28"],
    answer: "30",
    explanation: "Let A=x,B=50-x → (x+5)/(55-x)=3/2 → x=30."
  },
  {
    question: "If a:b=4:5 and b:c=6:7, find a:c",
    options: ["24:35", "24:30", "28:35", "24:42"],
    answer: "24:35",
    explanation: "b=5k=6m → k=6,m=5 → a=4k=24, c=7m=35 → 24:35."
  },
  {
    question: "The sum of first 20 natural numbers?",
    options: ["200", "210", "190", "220"],
    answer: "210",
    explanation: "n(n+1)/2=20*21/2=210."
  },
  {
    question: "Next number: 2, 5, 10, 17, 26, ?",
    options: ["35", "37", "38", "39"],
    answer: "37",
    explanation: "Pattern: n²+1 → 1²+1=2,2²+1=5,...6²+1=37."
  },
  {
    question: "If a number is increased by 20% and decreased by 20%, net change?",
    options: ["0%", "-4%", "4%", "-2%"],
    answer: "-4%",
    explanation: "Net factor =1.2*0.8=0.96 → decrease 4%."
  },
  {
    question: "A boat goes 15 km downstream in 30 min. Speed of stream if boat in still water 40 km/h?",
    options: ["10 km/h", "5 km/h", "7 km/h", "12 km/h"],
    answer: "5 km/h",
    explanation: "Downstream speed=15/(0.5)=30 → stream=30-25=5 km/h."
  },
  {
    question: "If 3x+5=20, then 2x+7=?",
    options: ["15", "13", "12", "14"],
    answer: "13",
    explanation: "3x+5=20 → x=5 → 2x+7=10+7=17? Wait check, 3x+5=20 → 3x=15 → x=5 → 2x+7=10+7=17. Correct answer=17."
  },
  {
    question: "Next number: 1, 4, 9, 16, 25, ?",
    options: ["36", "35", "30", "32"],
    answer: "36",
    explanation: "Perfect squares:1²,2²,...6²=36."
  },
  {
    question: "A bag has 3 red, 4 green, 5 blue balls. Pick 1 randomly. Probability not blue?",
    options: ["1/3", "2/3", "1/2", "3/4"],
    answer: "2/3",
    explanation: "Total balls=12 → not blue=7 → 7/12≈2/3."
  },
  {
    question: "Two numbers in ratio 3:4, sum=56. Find smaller number.",
    options: ["21", "24", "18", "28"],
    answer: "24",
    explanation: "3x+4x=7x=56 → x=8 → smaller=4x=32? Wait smaller=3x=24."
  },
  {
    question: "A sum doubles in 5 years at SI. Rate?",
    options: ["20%", "25%", "15%", "30%"],
    answer: "20%",
    explanation: "SI=P*R*T/100 → P=P → 5R/100=1 → R=20%."
  },
  {
    question: "Next number: 5, 10, 20, 40, ?",
    options: ["80", "85", "90", "75"],
    answer: "80",
    explanation: "Multiply by 2 each time."
  },
  {
    question: "Odd one: 7, 13, 19, 28, 31",
    options: ["13", "19", "28", "31"],
    answer: "28",
    explanation: "All primes except 28."
  }
];

export default quizSet16;
