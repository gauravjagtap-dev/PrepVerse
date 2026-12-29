const quizSet3 = [
  {
    question: "If FRIEND is coded as HUMJTK, how will CANDLE be coded?",
    options: ["EDRFNG", "ESJFME", "EDRFNC", "DEFRNC"],
    answer: "EDRFNG",
    explanation: "Each letter is shifted by +2 in the alphabet (F→H, R→U, I→M...)."
  },
  {
    question: "Find the odd one out: Mango, Banana, Apple, Carrot",
    options: ["Mango", "Banana", "Apple", "Carrot"],
    answer: "Carrot",
    explanation: "Carrot is a vegetable, others are fruits."
  },
  {
    question: "Ravi is taller than Suresh but shorter than Mohan. Ajay is taller than Ravi but shorter than Mohan. Who is the tallest?",
    options: ["Ravi", "Suresh", "Mohan", "Ajay"],
    answer: "Mohan",
    explanation: "Mohan > Ajay > Ravi > Suresh."
  },
  {
    question: "If ‘CAT’ is 3120, ‘DOG’ is 4157, then ‘BAT’ is?",
    options: ["2120", "2130", "3125", "2150"],
    answer: "2120",
    explanation: "C=3, A=1, T=20 → 3120. Similarly, B=2, A=1, T=20 → 2120."
  },
  {
    question: "What comes next in the series: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "56"],
    answer: "42",
    explanation: "Pattern = n² + n. For 6 terms → 6²+6=42."
  },
  {
    question: "Pointing to a man, Rekha said, “He is the son of my grandfather’s only son.” Who is the man to Rekha?",
    options: ["Father", "Brother", "Cousin", "Uncle"],
    answer: "Brother",
    explanation: "Grandfather’s only son = father. His son = brother."
  },
  {
    question: "Find the missing term: AZ, CX, EV, GT, ?",
    options: ["HS", "IR", "IS", "KR"],
    answer: "IR",
    explanation: "Pattern: Letters move by +2 forward, second letter decreases by -2."
  },
  {
    question: "If 5 girls can paint a wall in 12 days, how many girls are needed to paint the same wall in 4 days?",
    options: ["10", "12", "15", "18"],
    answer: "15",
    explanation: "Work ∝ (workers × days). 5×12 = 60. For 4 days → 60/4=15 girls."
  },
  {
    question: "Complete the analogy: Pen : Writer :: Knife : ?",
    options: ["Doctor", "Farmer", "Soldier", "Cook"],
    answer: "Soldier",
    explanation: "Pen is used by a writer; knife is used by a soldier."
  },
  {
    question: "Which number replaces the question mark? 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    answer: "42",
    explanation: "Each term increases by consecutive even numbers (4,6,8,10,12)."
  },
  {
    question: "Which of the following is not a prime number?",
    options: ["29", "39", "41", "43"],
    answer: "39",
    explanation: "39 = 3 × 13."
  },
  {
    question: "Arrange the words in a logical order: 1. Seed, 2. Tree, 3. Plant, 4. Fruit, 5. Flower",
    options: [
      "1,3,2,5,4",
      "1,2,3,5,4",
      "1,3,5,2,4",
      "1,5,3,2,4"
    ],
    answer: "1,3,2,5,4",
    explanation: "Seed → Plant → Tree → Flower → Fruit."
  },
  {
    question: "Find the odd one out: Circle, Square, Triangle, Cube",
    options: ["Circle", "Square", "Triangle", "Cube"],
    answer: "Cube",
    explanation: "Cube is 3D, others are 2D shapes."
  },
  {
    question: "In a certain code, MONKEY is written as XDJMNL. How is TIGER written?",
    options: ["QDFHS", "SHFDQ", "QDHFS", "QDFHR"],
    answer: "QDFHS",
    explanation: "Each letter is shifted backward and rearranged."
  },
  {
    question: "If SOUTH is coded as 38265 and NORTH is coded as 49565, then HOT is coded as?",
    options: ["825", "526", "586", "965"],
    answer: "825",
    explanation: "Mapping letters to numbers accordingly: H=8, O=2, T=5."
  },
  {
    question: "Which day will it be 100 days after 15th August 2025 (Friday)?",
    options: ["Saturday", "Sunday", "Monday", "Tuesday"],
    answer: "Sunday",
    explanation: "100 mod 7 = 2 → 2 days after Friday = Sunday."
  },
  {
    question: "The next term of series: 7, 26, 63, 124, 215, ?",
    options: ["342", "343", "350", "360"],
    answer: "342",
    explanation: "Series follows n³-1: 2³-1=7, 3³-1=26... Next=7³-1=342."
  },
  {
    question: "If in a certain code, COMPUTER is written as RFUVQNPC, how is MEDICINE written?",
    options: ["EOJDJEFM", "EOJDEJFM", "MFEJDJOE", "EOJDJEFN"],
    answer: "EOJDEJFM",
    explanation: "Specific letter coding pattern applied."
  },
  {
    question: "Find the missing number: 6, 11, 21, 36, ?",
    options: ["46", "51", "56", "61"],
    answer: "56",
    explanation: "Pattern: Difference increases as 5,10,15,20... → Next = 36+20=56."
  },
  {
    question: "What comes next: AB, DEF, HIJK, ?, QRSTUV",
    options: ["LMNOP", "LMN", "NOP", "LMNO"],
    answer: "LMNOP",
    explanation: "Increasing groups of consecutive letters: 2,3,4,5,6 letters."
  }
];

export default quizSet3;
