import { BookOpen, Play, Trophy, Timer } from "lucide-react";

const QuizStart = ({currentScreenHandler, numberOfQuestions, quizTimeInSec, formatTime}) => {

  return (
    <div className="quizStart ">
      <div className="container p-3 sm:p-4 md:p-5">
        <div className="content flex flex-col justify-center w-[95%] sm:w-[90%] md:w-[80%] lg:w-[70%] max-w-4xl gap-3 sm:gap-4 md:gap-5 mx-auto h-[90vh] bg-white rounded-2xl p-3 sm:p-4 md:p-5">
          <div className="up flex-center flex-col gap-2">
            <div className="bookIcon flex-center p-1 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-200 text-blue-700">
              <BookOpen size={20} className="sm:w-6 sm:h-6" />
            </div>
            <h2 className="font-bold text-xl sm:text-2xl md:text-3xl">React Knowledge Quiz</h2>
            <p className="w-[90%] sm:w-[80%] md:w-[70%] text-xs sm:text-sm text-gray-500 text-center">
              Test your knowledge of React, Javascript, and web development.{" "}
              <br />
              Answer multiple choice questions and see how well you know the
              fundamentals!
            </p>
            <div className="boxes flex flex-col sm:flex-row flex-between gap-2 sm:gap-3 w-[95%] sm:w-[90%] pt-2">
              <div className="questions box bg-blue-200 flex-1">
                <div className="icon-text flex-center text-blue-900">
                  <BookOpen size={20} className="sm:w-6 sm:h-6" />
                  <p className="text">{numberOfQuestions}</p>
                </div>

                <h3>Questions</h3>
              </div>
              <div className="time box flex-1 bg-pink-200">
                <div className="icon-text flex-center text-pink-900">
                  <Timer size={20} className="sm:w-6 sm:h-6" />
                  <p className="text">{formatTime(quizTimeInSec)}</p>
                </div>

                <h3>Time Limit</h3>
              </div>
              <div className="maxScore box flex-1 bg-green-200">
                <div className="icon-text flex-center text-green-900">
                  <Trophy size={20} className="sm:w-6 sm:h-6" />
                  <p className="text">100%</p>
                </div>

                <h3>Max Score</h3>
              </div>
            </div>
          </div>
          <div className="quizRules ">
            <h3 className="text-xs sm:text-sm font-semibold text-center py-2">
              Quiz Rules
            </h3>
            <div className="rules w-[95%] sm:w-[90%] mx-auto bg-gray-50 p-2 sm:p-3 rounded">
              <ul className="flex justify-center flex-col gap-2">
                <li>
                  <span>1</span>Each question has multiple choice answers
                </li>
                <li>
                  <span>2</span>You have {Math.floor(quizTimeInSec / 60)} minutes to complete all questions
                </li>
                <li>
                  <span>3</span>Once you select an answer, you'll see the
                  explanation
                </li>
                <li>
                  <span>4</span>You can navigate back to previous questions
                </li>
              </ul>
            </div>
          </div>
          <div className="startQuiz flex-center">
            <button
            onClick={() => currentScreenHandler("quiz")}
             className="start flex-center gap-1 cursor-pointer bg-linear-to-t from-sky-500 to-indigo-500 text-white text-sm sm:text-xs w-fit px-4 sm:px-3 py-2 sm:py-1 rounded min-h-[44px] hover:opacity-90 transition-opacity">
              <Play size={18} /> Start Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizStart;
