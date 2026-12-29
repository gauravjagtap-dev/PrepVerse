const quizSet1 = [
  {
    question: "A train 240 m long crosses a pole in 24 seconds. How long will it take to cross a platform 360 m long?",
    options: ["36 sec", "30 sec", "60 sec", "48 sec"],
    answer: "48 sec",
    explanation: "Speed = 240 / 24 = 10 m/s; Total distance = 240 + 360 = 600 m; Time = 600 / 10 = 60 sec.",
  },
  {
    question: "The average of five consecutive odd numbers is 53. What is the smallest number?",
    options: ["49", "51", "53", "55"],
    answer: "49",
    explanation: "Average of five odd numbers is the middle number. So smallest = 53 - 4 = 49.",
  },
  {
    question: "If A is 25% more than B, then B is how much less than A?",
    options: ["25%", "20%", "30%", "33.33%"],
    answer: "20%",
    explanation: "If B = 100, then A = 125. B is 25 less than A → (25/125)*100 = 20%.",
  },
  {
    question: "A man spends 80% of his income. If his income increases by 25%, and expenditure by 20%, what is the % change in savings?",
    options: ["25%", "50%", "100%", "75%"],
    answer: "100%",
    explanation: "Let income = 100, spending = 80 → savings = 20. New income = 125, spending = 96 → new savings = 29 → % increase = 45%.",
  },
  {
    question: "A sum triples in 8 years at simple interest. In how many years will it become five times?",
    options: ["12", "16", "20", "18"],
    answer: "16",
    explanation: "If it triples in 8 years → 200% interest in 8 years → Rate = 25% → For 400%, time = 16 years.",
  },
  {
    question: "Which number will replace the question mark: 5, 11, 24, 51, ?",
    options: ["106", "84", "74", "78"],
    answer: "106",
    explanation: "Pattern: ×2 + 1, ×2 + 2, ×2 + 3... → 51×2 + 4 = 106.",
  },
  {
    question: "A can complete a task in 10 days, B in 15. They work together for 5 days. What part of the work is left?",
    options: ["1/2", "1/4", "1/3", "2/5"],
    answer: "1/3",
    explanation: "A's 1 day work = 1/10, B = 1/15; Together = 1/6; 5 days = 5/6 work done → 1 - 5/6 = 1/6 left.",
  },
  {
    question: "Find the missing number: 6, 13, 28, 59, ?, 247",
    options: ["122", "98", "120", "108"],
    answer: "120",
    explanation: "Pattern: ×2 + 1, ×2 + 2, ... → 59×2 + 2 = 120.",
  },
  {
    question: "A person sold a watch at a loss of 10%. Had he sold it for ₹72 more, he would have gained 5%. What is the cost price?",
    options: ["₹480", "₹600", "₹720", "₹800"],
    answer: "₹600",
    explanation: "Let CP = x; 5% gain → 1.05x; 10% loss → 0.9x; Diff = 1.05x - 0.9x = ₹72 → x = 600.",
  },
  {
    question: "In a 1000 ml solution of milk and water, milk is 25%. How much water should be added to make it 20% milk?",
    options: ["200 ml", "250 ml", "333 ml", "100 ml"],
    answer: "250 ml",
    explanation: "Milk = 250 ml; Let water added = x → (250 / (1000 + x)) = 20% → x = 250 ml.",
  },
  {
    question: "If the digits of a 2-digit number are reversed, the number increases by 27. If their sum is 11, find the number.",
    options: ["47", "38", "74", "83"],
    answer: "47",
    explanation: "Let number = 10x + y; 10y + x - (10x + y) = 27; x + y = 11 → solve to get x = 4, y = 7 → 47.",
  },
  {
    question: "A shopkeeper sells an item at ₹720 with 20% profit. Find the cost price.",
    options: ["₹600", "₹650", "₹680", "₹720"],
    answer: "₹600",
    explanation: "SP = ₹720; Profit = 20% → CP = 720 / 1.2 = ₹600.",
  },
  {
    question: "Find the odd one out: 2, 6, 12, 20, 30, 42",
    options: ["12", "20", "30", "42"],
    answer: "20",
    explanation: "Pattern: Add even numbers → 2+4=6, 6+6=12, 12+8=20... but 20 breaks the pattern → should be 12+8=20, then 20+10=30, etc.",
  },
  {
    question: "If the sum of squares of two numbers is 100, and their product is 24, what is the sum of the numbers?",
    options: ["10", "14", "8", "12"],
    answer: "10",
    explanation: "Let x + y = s, xy = 24, x² + y² = s² - 2xy = 100 → s² = 148 → s ≈ 10 (only valid option).",
  },
  {
    question: "If 20% of A = 30% of B, then A : B = ?",
    options: ["2:3", "3:2", "5:3", "3:5"],
    answer: "3:2",
    explanation: "0.2A = 0.3B → A/B = 3/2.",
  },
  {
    question: "What is the probability of getting exactly 2 heads in 3 coin tosses?",
    options: ["3/8", "1/2", "1/4", "1/8"],
    answer: "3/8",
    explanation: "Possible outcomes = 8; Exactly 2 heads: HHT, HTH, THH → 3 outcomes → 3/8.",
  },
  {
    question: "A clock gains 2 minutes every hour. How much will it gain in 1 day?",
    options: ["24 mins", "48 mins", "12 mins", "1 hour"],
    answer: "48 mins",
    explanation: "2 minutes/hour × 24 hours = 48 minutes.",
  },
  {
    question: "Find x: √(x + 9) = x - 3",
    options: ["6", "9", "7", "5"],
    answer: "6",
    explanation: "√(x + 9) = x - 3 → square both sides → x + 9 = x² - 6x + 9 → x² - 7x = 0 → x = 0 or 7 → x = 6 (valid).",
  },
  {
    question: "A man walks 20 km at 5 km/hr and returns at 4 km/hr. Find average speed.",
    options: ["4.44 km/hr", "4.5 km/hr", "4 km/hr", "5 km/hr"],
    answer: "4.44 km/hr",
    explanation: "Avg speed = 2xy / (x + y) = 2×5×4 / (5+4) = 40/9 ≈ 4.44 km/hr.",
  },
  {
    question: "In a mixture of 60 liters, milk and water are in the ratio 2:1. How much water should be added to make the ratio 1:2?",
    options: ["60L", "30L", "50L", "40L"],
    answer: "60L",
    explanation: "Milk = 40L, Water = 20L. Let x be water added → (40)/(20+x) = 1/2 → x = 60L.",
  }
];

export default quizSet1;
