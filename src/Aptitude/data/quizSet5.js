const quizSet5 = [
  {
    question: "Which of the following is a NoSQL database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
    answer: "MongoDB",
    explanation: "MongoDB is a document-oriented NoSQL database."
  },
  {
    question: "What is the time complexity of accessing an element in an array by index?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    answer: "O(1)",
    explanation: "Arrays provide constant-time access to elements by index."
  },
  {
    question: "Which layer of the OSI model provides routing and forwarding?",
    options: ["Transport", "Network", "Data Link", "Application"],
    answer: "Network",
    explanation: "The Network layer handles logical addressing, routing, and forwarding."
  },
  {
    question: "In C programming, what does the 'static' keyword do for a variable?",
    options: [
      "Variable can be accessed globally",
      "Variable retains value between function calls",
      "Variable is stored in heap",
      "Variable is read-only"
    ],
    answer: "Variable retains value between function calls",
    explanation: "Static variables maintain their value even after the function exits."
  },
  {
    question: "Which data structure uses FIFO (First In First Out)?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
    explanation: "Queue follows First In First Out principle."
  },
  {
    question: "What is the main function of DNS in networking?",
    options: [
      "Routing data packets",
      "Resolving domain names to IP addresses",
      "Establishing TCP connection",
      "Encrypting data"
    ],
    answer: "Resolving domain names to IP addresses",
    explanation: "DNS translates human-readable domain names to machine IP addresses."
  },
  {
    question: "Which of these is a non-linear data structure?",
    options: ["Array", "Linked List", "Stack", "Tree"],
    answer: "Tree",
    explanation: "Trees and graphs are non-linear; arrays, lists, and stacks are linear."
  },
  {
    question: "In TCP/IP model, which layer is responsible for end-to-end communication?",
    options: ["Network", "Transport", "Data Link", "Physical"],
    answer: "Transport",
    explanation: "The Transport layer ensures reliable end-to-end communication."
  },
  {
    question: "Which SQL command is used to remove a table from the database?",
    options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
    answer: "DROP",
    explanation: "DROP removes the entire table structure and its data."
  },
  {
    question: "In OS, what does a semaphore primarily prevent?",
    options: ["Deadlock", "Race condition", "Memory leak", "Segmentation fault"],
    answer: "Race condition",
    explanation: "Semaphores control access to shared resources to prevent race conditions."
  },
  {
    question: "What is the output of this Python code? `print(type(lambda x: x))`",
    options: ["<class 'function'>", "<class 'lambda'>", "<class 'object'>", "<class 'method'>"],
    answer: "<class 'function'>",
    explanation: "In Python, lambda expressions are still of type 'function'."
  },
  {
    question: "Which sorting algorithm has the best average-case complexity?",
    options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"],
    answer: "Quick Sort",
    explanation: "Quick Sort has average-case complexity O(n log n)."
  },
  {
    question: "Which of the following is a routing protocol?",
    options: ["HTTP", "FTP", "OSPF", "SMTP"],
    answer: "OSPF",
    explanation: "OSPF is a network routing protocol used for exchanging routing info."
  },
  {
    question: "Which memory type is fastest?",
    options: ["RAM", "Cache", "Hard Disk", "SSD"],
    answer: "Cache",
    explanation: "Cache memory is located on the CPU and is fastest."
  },
  {
    question: "What is the output of `print(5//2)` in Python?",
    options: ["2.5", "2", "3", "Error"],
    answer: "2",
    explanation: "The '//' operator performs floor division, discarding the decimal part."
  },
  {
    question: "In DBMS, what does ACID stand for?",
    options: [
      "Atomicity, Consistency, Isolation, Durability",
      "Accuracy, Consistency, Integrity, Data",
      "Atomic, Correct, Indexed, Durable",
      "Access, Control, Integrity, Data"
    ],
    answer: "Atomicity, Consistency, Isolation, Durability",
    explanation: "ACID ensures reliable database transactions."
  },
  {
    question: "Which of the following is NOT a programming paradigm?",
    options: ["Procedural", "Object-Oriented", "Functional", "Hierarchical"],
    answer: "Hierarchical",
    explanation: "Hierarchical is not a programming paradigm."
  },
  {
    question: "Which of these is used for error detection in data transmission?",
    options: ["Parity Bit", "Multiplexer", "Router", "Bridge"],
    answer: "Parity Bit",
    explanation: "Parity bits help detect errors in transmitted data."
  },
  {
    question: "Which of the following is a stack operation?",
    options: ["Enqueue", "Dequeue", "Push", "Insert"],
    answer: "Push",
    explanation: "Push adds an element to the top of the stack."
  },
  {
    question: "In networking, what does IP stand for?",
    options: ["Internet Protocol", "Internal Process", "Interface Port", "Internet Port"],
    answer: "Internet Protocol",
    explanation: "IP defines addressing and routing for devices on a network."
  }
];

export default quizSet5;
