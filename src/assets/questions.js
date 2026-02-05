export const questionsData = [
  {
    id: 1,
    question: "What is React?",
    options: [
      "A JavaScript library for building user interfaces",
      "A programming language",
      "A CSS framework",
      "A database"
    ],
    correctAnswer: 0,
    explanation: "React is a JavaScript library used to build user interfaces.",
    selectedAnswer: -1,
    isCorrect: false,
  },
  {
    id: 2,
    question: "What is JSX?",
    options: [
      "A CSS preprocessor",
      "A JavaScript syntax extension",
      "A database query language",
      "A browser API"
    ],
    correctAnswer: 1,
    explanation: "JSX allows you to write HTML-like syntax inside JavaScript.",
    selectedAnswer: -1,
    isCorrect: false,
  },
  {
    id: 3,
    question: "Which hook is used to manage state in React?",
    options: [
      "useEffect",
      "useRef",
      "useState",
      "useMemo"
    ],
    correctAnswer: 2,
    explanation: "useState is used to manage local state in functional components.",
    selectedAnswer: -1,
    isCorrect: false
  },
  {
    id: 4,
    question: "What does useEffect run?",
    options: [
      "Only once",
      "On every render",
      "When dependencies change",
      "All of the above"
    ],
    correctAnswer: 3,
    explanation: "useEffect behavior depends on the dependency array.",
    selectedAnswer: -1,
    isCorrect: false,
  },
  {
    id: 5,
    question: "What is the purpose of key prop in lists?",
    options: [
      "Styling elements",
      "Improving performance",
      "Identifying elements uniquely",
      "All of the above"
    ],
    correctAnswer: 2,
    explanation: "Keys help React identify which items changed.",
    selectedAnswer: -1,
    isCorrect: false,
  },
  {
    id: 6,
    question: "What is a React component?",
    options: [
      "A JavaScript function that returns JSX",
      "A CSS class",
      "A database table",
      "A browser API"
    ],
    correctAnswer: 0,
    explanation: "A React component is a JavaScript function or class that returns JSX to describe the UI.",
    selectedAnswer: -1,
    isCorrect: false,
  },
  {
    id: 7,
    question: "What does 'props' stand for in React?",
    options: [
      "Properties",
      "Parameters",
      "Protocols",
      "Programs"
    ],
    correctAnswer: 0,
    explanation: "Props stands for properties and are used to pass data from parent to child components.",
    selectedAnswer: -1,
    isCorrect: false,
  }
];
