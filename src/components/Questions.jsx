const Questions = ({
  currentQuestion,
  currentNoHandler,
  progressPercent,
  checkAnswerHandler,
  currentNo,
  numberOfQuestions,
  previousQuestionHandler,
}) => {
  const answerBtnHandler = (index) => {
    checkAnswerHandler(index);
  };

  const nextClickHandler = () => {
    currentNoHandler();
  };

  if (!currentQuestion) {
    return (
      <div className="questions container bg-white rounded-lg p-4">
        <p className="text-gray-500">Question not found.</p>
      </div>
    );
  }

  return (
    <div className="questions container bg-white rounded-lg">
      <div className="content p-3 sm:p-4 md:p-5">
        <h2 className="p-2 sm:p-3 text-base sm:text-lg md:text-xl font-semibold">{currentQuestion.question}</h2>
        <div className="answers flex flex-col gap-2 sm:gap-3 p-2">
          {currentQuestion.options.map((op, index) => {
            const isCorrect =
              currentQuestion.isChecked &&
              index === currentQuestion.correctAnswer;

            const isWrongSelected =
              currentQuestion.isChecked &&
              index === currentQuestion.selectedAnswer &&
              index !== currentQuestion.correctAnswer;

            const isSelected = currentQuestion.selectedAnswer === index;

            return (
              <button
                key={index}
                onClick={() => answerBtnHandler(index)}
                disabled={currentQuestion.isChecked}
                className={`
                  answer px-3 sm:px-4 py-2 sm:py-3 rounded border-2 transition min-h-[44px] text-sm sm:text-base text-start
                  ${isCorrect ? "bg-green-100 border-green-500" : ""}
                  ${isWrongSelected ? "bg-red-100 border-red-500" : ""}
                  ${isSelected && !currentQuestion.isChecked ? "bg-gray-400 border-gray-600" : ""}
                  ${!currentQuestion.isChecked ? "hover:bg-gray-200 cursor-pointer" : "cursor-not-allowed opacity-70"}
                `}
              >
                {op}
              </button>
            );
          })}
        </div>
        
        {/* Explanation Section */}
        {currentQuestion.isChecked && currentQuestion.explanation && (
          <div className="explanation mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-500">
            <p className="text-sm sm:text-base text-gray-700">
              <strong className="text-blue-700">Explanation:</strong>{" "}
              <span className="text-gray-600">{currentQuestion.explanation}</span>
            </p>
          </div>
        )}
        
        <div className="navigation flex justify-between items-center p-2 sm:p-3 gap-2">
          <button
            disabled={currentNo === 1}
            onClick={previousQuestionHandler}
            className={`px-4 sm:px-3 py-2 sm:py-1 rounded text-white min-h-[44px] transition-colors ${
              currentNo === 1 
                ? "bg-gray-300 opacity-50 cursor-not-allowed" 
                : "bg-gray-400 hover:bg-gray-500 cursor-pointer"
            }`}
          >
            Previous
          </button>
          <button
            disabled={!currentQuestion.isAnswerSelected}
            onClick={() => nextClickHandler()}
            className={`px-4 sm:px-3 py-2 sm:py-1 rounded text-white min-h-[44px] cursor-pointer transition-colors ${
              currentQuestion.isAnswerSelected
                ? "bg-linear-to-r from-violet-500 to-fuchsia-500 hover:opacity-90"
                : "bg-gray-500 opacity-50 cursor-not-allowed"
            }`}
          >
            {currentNo >= numberOfQuestions ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Questions;
