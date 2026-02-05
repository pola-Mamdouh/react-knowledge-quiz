import { TimerIcon } from "lucide-react";
import { useEffect, useRef } from "react";

const Timer = ({ quizTimeInSec, quizState, timeLeft, setTimeLeft, formatTime, onTimeUp }) => {
  const intervalRef = useRef(null);

  useEffect(() => {
    if (quizState !== "STARTED") {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          if (onTimeUp) {
            onTimeUp(); // Trigger quiz end
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [quizState, setTimeLeft, onTimeUp]);

  return (
    <div className="flex-center gap-1 flex-1 font-bold">
      <TimerIcon />
      <span>{formatTime(timeLeft)}</span>
    </div>
  );
};

export default Timer;
