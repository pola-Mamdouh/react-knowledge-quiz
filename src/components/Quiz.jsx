import Questions from "./Questions";
import ProgressBar from "./ProgressBar";
import Timer from "./Timer";

const Quiz = ({
  currentQuestion,
  numberOfQuestions,
  currentNoHandler,
  progressPercent,
  currentNo,
  checkAnswerHandler,
  quizTimeInSec,
  quizState,
  timeLeft,
  setTimeLeft,
  formatTime,
  previousQuestionHandler
}) => {
  const handleTimeUp = () => {
    // Timer will trigger this when time reaches 0
    // The auto-end logic is handled in App.jsx
  };

  return (
    <div className="container w-[95%] sm:w-[90%] md:w-[80%] lg:w-[70%] max-w-4xl mx-auto py-3 sm:py-4 md:py-5">
      <div className="content flex flex-col gap-3 sm:gap-4 md:gap-5 p-2 sm:p-3 md:p-4">
        <div className="data bg-white rounded-lg p-3 sm:p-4 md:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="count-per-prog flex flex-col flex-1 w-full sm:w-auto min-w-0">
            <div className="count flex justify-between items-center pb-2 gap-2">
              <h4 className="font-semibold text-sm sm:text-base truncate">
                Question ({currentNo}/{numberOfQuestions})
              </h4>
              <div className="per flex-shrink-0">
                <p className="text-sm sm:text-base font-semibold">{Math.round(progressPercent)}%</p>
              </div>
            </div>
            <ProgressBar
              progressPercent={progressPercent}
              numberOfQuestions={numberOfQuestions}
            />
          </div>

          <div className="prog-timer flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto pt-3 sm:pt-0 sm:pl-4 border-t sm:border-t-0 sm:border-l border-gray-200">
            <Timer
              formatTime={formatTime}
              timeLeft={timeLeft}
              setTimeLeft={setTimeLeft}
              quizTimeInSec={quizTimeInSec}
              quizState={quizState}
              onTimeUp={handleTimeUp}
            />
          </div>
        </div>
        <Questions
          checkAnswerHandler={checkAnswerHandler}
          progressPercent={progressPercent}
          currentQuestion={currentQuestion}
          currentNoHandler={currentNoHandler}
          currentNo={currentNo}
          numberOfQuestions={numberOfQuestions}
          previousQuestionHandler={previousQuestionHandler}
        />
      </div>
    </div>
  );
};

export default Quiz;
