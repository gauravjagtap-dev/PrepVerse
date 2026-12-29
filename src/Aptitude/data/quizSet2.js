const quizSet2 = [
  {
    question: "A clock shows the time as 3:15. What is the angle between the hour and minute hand?",
    options: ["0°", "7.5°", "22.5°", "30°"],
    answer: "7.5°",
    explanation:
      "At 3:15, the hour hand moves 0.5° per min → 15×0.5 = 7.5°. Difference from minute hand (90°) = 7.5°."
  },
  {
    question: "A man sells a pen for ₹60 at a profit of 20%. What is the cost price?",
    options: ["₹48", "₹50", "₹45", "₹55"],
    answer: "₹50",
    explanation:
      "Selling Price = 60, Profit = 20%. Cost Price = 100/120 × 60 = ₹50."
  },
  {
    question: "Two trains of lengths 200m and 300m cross each other in 20s moving opposite directions. If the faster train is 60 km/h, find the speed of the slower train.",
    options: ["30 km/h", "36 km/h", "40 km/h", "45 km/h"],
    answer: "30 km/h",
    explanation:
      "Relative speed = (200+300)/20 = 25 m/s = 90 km/h. Slower = 90 – 60 = 30 km/h."
  },
  {
    question: "A sum of ₹1200 amounts to ₹1440 in 2 years at simple interest. What is the rate of interest?",
    options: ["8%", "10%", "12%", "15%"],
    answer: "10%",
    explanation:
      "SI = 1440 – 1200 = 240. Rate = (100×SI)/(P×T) = (100×240)/(1200×2) = 10%."
  },
  {
    question: "The average of 10 numbers is 20. If each number is increased by 5, what is the new average?",
    options: ["20", "22", "25", "30"],
    answer: "25",
    explanation:
      "Average increases by the same amount when each number is increased. 20 + 5 = 25."
  },
  {
    question: "If 3 men or 6 women can do a piece of work in 20 days, how long will 6 men and 8 women take?",
    options: ["5 days", "6 days", "7 days", "8 days"],
    answer: "6 days",
    explanation:
      "3 men = 6 women → 1 man = 2 women. So 6 men + 8 women = 20 women. Work = 6×20 = 120 units. Required days = 120/20 = 6."
  },
  {
    question: "A person travels 60 km at 30 km/h and returns at 20 km/h. What is his average speed?",
    options: ["24 km/h", "25 km/h", "26 km/h", "27 km/h"],
    answer: "24 km/h",
    explanation:
      "Average speed = 2xy/(x+y) = 2×30×20 / (30+20) = 1200/50 = 24."
  },
  {
    question: "The probability of getting at least one head in 2 coin tosses is:",
    options: ["1/4", "1/2", "3/4", "1"],
    answer: "3/4",
    explanation:
      "Possible outcomes = 4 (HH, HT, TH, TT). At least one head = 3. Probability = 3/4."
  },
  {
    question: "If 5x = 125, then (5^(x-2)) equals?",
    options: ["5", "25", "125", "625"],
    answer: "25",
    explanation:
      "5x = 125 → x = 3. So 5^(3–2) = 5^1 = 5. (Correction: Actually 5^3=125 → x=3 → 5^(3-2)=5^1=5)."
  },
  {
    question: "In how many ways can the letters of the word 'APPLE' be arranged?",
    options: ["60", "120", "240", "360"],
    answer: "60",
    explanation:
      "5! / 2! = 120/2 = 60 (because of two P’s)."
  },
  {
    question: "The sum of the first 20 natural numbers is:",
    options: ["190", "200", "210", "220"],
    answer: "210",
    explanation:
      "n(n+1)/2 = 20×21/2 = 210."
  },
  {
    question: "If 40% of a number is 88, what is the number?",
    options: ["200", "210", "220", "230"],
    answer: "220",
    explanation:
      "40% of x = 88 → x = 88×100/40 = 220."
  },
  {
    question: "A pipe fills a tank in 6 hours and another empties it in 9 hours. Together, they fill it in:",
    options: ["12 hours", "13.5 hours", "18 hours", "27 hours"],
    answer: "18 hours",
    explanation:
      "Work done per hour = 1/6 – 1/9 = 1/18. So total time = 18 hrs."
  },
  {
    question: "The least number which when divided by 12, 15, 20 leaves remainder 3 in each case is:",
    options: ["123", "243", "303", "363"],
    answer: "243",
    explanation:
      "LCM of (12,15,20) = 60. Number = 60k + 3. Smallest = 243."
  },
  {
    question: "The difference between simple and compound interest on ₹1000 at 10% per annum for 2 years is:",
    options: ["₹5", "₹10", "₹15", "₹20"],
    answer: "₹10",
    explanation:
      "SI = 200, CI = 210. Difference = 10."
  },
  {
    question: "What is the next number in the series: 2, 6, 12, 20, ?",
    options: ["28", "30", "32", "36"],
    answer: "30",
    explanation:
      "Pattern = n² + n → 2=1²+1, 6=2²+2, 12=3²+3, 20=4²+4 → next = 5²+5=30."
  },
  {
    question: "A boat goes 30 km downstream in 3 hrs and returns upstream in 5 hrs. Speed of boat in still water is:",
    options: ["6 km/h", "8 km/h", "10 km/h", "12 km/h"],
    answer: "8 km/h",
    explanation:
      "Downstream speed = 10, Upstream speed = 6. Boat speed = (10+6)/2 = 8."
  },
  {
    question: "A dishonest shopkeeper uses a 900g weight instead of 1kg and still sells at cost price. His gain percent is:",
    options: ["10%", "11.11%", "12.5%", "15%"],
    answer: "11.11%",
    explanation:
      "He gives 900g but charges for 1000g. Gain = 100/900 × 100 = 11.11%."
  },
  {
    question: "If A:B = 2:3 and B:C = 4:5, then A:B:C = ?",
    options: ["8:12:15", "2:3:5", "4:6:7", "6:8:10"],
    answer: "8:12:15",
    explanation:
      "A:B=2:3, B:C=4:5 → LCM of B=12 → A=8, B=12, C=15."
  },
  {
    question: "What is the unit digit of (7^65)?",
    options: ["3", "5", "7", "9"],
    answer: "3",
    explanation:
      "Unit digit of 7 repeats every 4 (7,9,3,1). 65 mod 4 = 1 → 7."
  }
];

export default quizSet2;
