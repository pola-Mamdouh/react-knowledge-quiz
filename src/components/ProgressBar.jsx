const ProgressBar = ({numberOfQuestions, progressPercent}) => {
  const roundedPercent = Math.round(progressPercent);

  return (
    <div 
      className='progressBar bg-gray-300 h-3 rounded overflow-hidden transition-all'
      role="progressbar"
      aria-valuenow={roundedPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Quiz progress: ${roundedPercent}%`}
    >
      <div 
        className="bar duration-300 h-full bg-linear-to-r from-violet-500 to-fuchsia-500 transition-all"
        style={{width: `${progressPercent}%`}}
      ></div>
    </div>
  );
};

export default ProgressBar;