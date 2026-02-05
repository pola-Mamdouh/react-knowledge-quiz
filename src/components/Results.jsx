import { Award, Target, Timer, Trophy } from "lucide-react";

const Results = ({ numberOfQuestions, countCorrectAnswers, questions, timeLeft, formatTime, onRestart }) => {
  const scorePercentage = (countCorrectAnswers * 100) / numberOfQuestions;

  const getPerformanceMessage = (percentage) => {
    if (percentage >= 90) return "Excellent! You're a React expert! 🎉";
    if (percentage >= 70) return "Great job! You have a solid understanding. 👍";
    if (percentage >= 50) return "Good effort! Keep practicing. 💪";
    return "Keep learning! Review the fundamentals. 📚";
  };

  return (
    <div className="results">
      <div className="container p-3 sm:p-4 md:p-5">
        <div className="content flex flex-col justify-center w-[95%] sm:w-[90%] md:w-[80%] lg:w-[70%] max-w-4xl gap-3 sm:gap-4 md:gap-5 mx-auto min-h-[90vh] bg-white rounded-2xl p-4 sm:p-5 md:p-6">
          <div className="up flex-center flex-col gap-2 sm:gap-3">
            <div className="bookIcon flex-center p-2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-pink-200">
              <Trophy className="w-10 h-10 sm:w-14 sm:h-14 text-pink-700" />
            </div>
            <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-center">Quiz Completed!</h2>
            <p className="text-base sm:text-lg md:text-xl font-bold text-center text-gray-700 px-2">
              {getPerformanceMessage(scorePercentage)}
            </p>
            <div className="boxes flex flex-col sm:flex-row justify-between items-stretch gap-2 sm:gap-3 w-[95%] sm:w-[90%] pt-2">
              <div className="questions box bg-blue-200">
                <div className="icon-text text-blue-900">
                  <Target className="w-6 h-6 sm:w-7 sm:h-7" />
                  <p className="text text-lg sm:text-xl">
                    {countCorrectAnswers}/{numberOfQuestions}
                  </p>
                </div>
                <h3>Correct</h3>
              </div>
              <div className="time box bg-pink-200">
                <div className="icon-text text-pink-900">
                  <Award className="w-6 h-6 sm:w-7 sm:h-7" />
                  <p className="text text-lg sm:text-xl">
                    {scorePercentage.toFixed(1)}%
                  </p>
                </div>
                <h3>Score</h3>
              </div>
              <div className="maxScore box bg-green-200">
                <div className="icon-text text-green-900">
                  <Timer className="w-6 h-6 sm:w-7 sm:h-7" />
                  <p className="text text-lg sm:text-xl">{formatTime(timeLeft)}</p>
                </div>
                <h3>Time Left</h3>
              </div>
            </div>
          </div>
          <div className="quizRules w-full">
            <h3 className="text-base sm:text-lg font-semibold text-center py-2">
              Question Review
            </h3>
            <div className="review w-full mx-auto bg-gray-50 p-2 sm:p-3 rounded">
              <ul className="flex flex-col gap-2 sm:gap-3">
                {questions.map((q, index) => {
                  return (
                    <details key={q.id} className="cursor-pointer">
                      <summary className={`text-xs sm:text-sm rounded p-2 sm:p-3 list-none ${
                        q.isCorrect ? "bg-green-200 hover:bg-green-300" : "bg-red-200 hover:bg-red-300"
                      } transition-colors`}>
                        <span className="font-semibold">
                          Question {index + 1}: {q.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                        </span>
                      </summary>
                      <div className="p-3 bg-gray-50 mt-2 rounded text-xs sm:text-sm">
                        <p className="font-semibold mb-2 text-gray-800">{q.question}</p>
                        <p className="text-gray-600 mb-1">
                          <span className="font-semibold">Your answer:</span>{" "}
                          {q.selectedAnswer >= 0 ? q.options[q.selectedAnswer] : "Not answered"}
                        </p>
                        <p className="text-gray-600 mb-2">
                          <span className="font-semibold">Correct answer:</span>{" "}
                          {q.options[q.correctAnswer]}
                        </p>
                        {q.explanation && (
                          <p className="text-gray-600 italic mt-2 pt-2 border-t border-gray-300">
                            <span className="font-semibold">Explanation:</span> {q.explanation}
                          </p>
                        )}
                      </div>
                    </details>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="actions flex-center mt-2 sm:mt-4">
            <button
              onClick={onRestart}
              className="px-6 sm:px-8 py-2 sm:py-3 bg-violet-500 text-white rounded hover:bg-violet-600 transition-colors min-h-[44px] text-sm sm:text-base font-semibold"
            >
              Restart Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
