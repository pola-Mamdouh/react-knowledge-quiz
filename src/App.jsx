import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Quiz from "./components/Quiz";
import QuizStart from "./components/QuizStart";
import Results from "./components/Results";
import { questionsData } from "./assets/questions";

function App() {
  const [questions, setQuestions] = useState(questionsData);
  const [currentNo, setCurrentNo] = useState(1);
  const [screen, setScreen] = useState("quizStart");
  const [quizTimeInSec] = useState(180);
  const [quizState, setQuizState] = useState("NOT STARTED");
  const [timeLeft, setTimeLeft] = useState(quizTimeInSec);

  const numberOfQuestions = questions.length;

  // Memoize currentQuestion for performance
  const currentQuestion = useMemo(() => {
    return questions.find((q) => q.id === currentNo);
  }, [questions, currentNo]);

  const progressPercent = useMemo(() => {
    return ((currentNo - 1) / numberOfQuestions) * 100;
  }, [currentNo, numberOfQuestions]);

  const countCorrectAnswers = useMemo(() => {
    return questions.filter((q) => q.isCorrect).length;
  }, [questions]);

  // Reset quiz state function
  const resetQuiz = () => {
    setQuestions(questionsData.map(q => ({
      ...q,
      selectedAnswer: -1,
      isAnswerSelected: false,
      isCorrect: false,
      isChecked: false
    })));
    setCurrentNo(1);
    setTimeLeft(quizTimeInSec);
  };

  useEffect(() => {
    if (screen === "quizStart") setQuizState("NOT STARTED");
    if (screen === "quiz") setQuizState("STARTED");
    if (screen === "results") setQuizState("FINISHED");
  }, [screen]);

  // Auto-end quiz when time runs out
  useEffect(() => {
    if (timeLeft === 0 && screen === "quiz") {
      setScreen("results");
      setQuizState("FINISHED");
    }
  }, [timeLeft, screen]);

  const currentScreenHandler = (scr) => {
    if (scr === "quiz") {
      resetQuiz(); // Reset when starting quiz
    }
    setScreen(scr);
  };

  const checkAnswerHandler = (index) => {
    const updated = questions.map((q) => {
      if (q.id === currentNo) {
        return {
          ...q,
          selectedAnswer: index,
          isAnswerSelected: true,
          isCorrect: index === q.correctAnswer,
          isChecked: true,
        };
      }
      return q;
    });

    setQuestions(updated);
  };

  const currentNoHandler = () => {
    if (currentNo < numberOfQuestions) {
      setCurrentNo((prev) => prev + 1);
    } else {
      setScreen("results");
    }
  };

  const previousQuestionHandler = () => {
    if (currentNo > 1) {
      setCurrentNo((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    resetQuiz();
    setScreen("quizStart");
  };

  const formatTime = (timeInSec) => {
    const minutes = Math.floor(timeInSec / 60);
    const seconds = timeInSec % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  // Validation: Check if questions array is empty
  if (!questionsData || questionsData.length === 0) {
    return (
      <div className="min-w-full min-h-screen bg-gray-400 flex-center">
        <div className="bg-white p-5 rounded-lg">
          <p className="text-red-500 font-semibold">Error: No questions available. Please add questions to start the quiz.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-full min-h-screen bg-gray-400">
      {screen === "quizStart" && (
        <QuizStart
          quizTimeInSec={quizTimeInSec}
          currentScreenHandler={currentScreenHandler}
          numberOfQuestions={numberOfQuestions}
          formatTime={formatTime}
        />
      )}

      {screen === "quiz" && (
        <Quiz
          formatTime={formatTime}
          quizState={quizState}
          quizTimeInSec={quizTimeInSec}
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
          checkAnswerHandler={checkAnswerHandler}
          currentNo={currentNo}
          progressPercent={progressPercent}
          currentQuestion={currentQuestion}
          numberOfQuestions={numberOfQuestions}
          currentNoHandler={currentNoHandler}
          previousQuestionHandler={previousQuestionHandler}
        />
      )}

      {screen === "results" && (
        <Results
          formatTime={formatTime}
          questions={questions}
          numberOfQuestions={numberOfQuestions}
          countCorrectAnswers={countCorrectAnswers}
          timeLeft={timeLeft}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
