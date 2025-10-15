import "../Quiz.css";

export const ProgressBar = ({
  progressPercent,
  isFinished,
  allCorrect,
}: {
  progressPercent: number;
  isFinished: boolean;
  allCorrect: boolean;
}) => {
  return (
    <div className="progress-container">
      <div
        className="progress-bar"
        style={{
          backgroundColor: allCorrect
            ? "#73C371"
            : isFinished
            ? "red"
            : "#73C371",
          width: `${progressPercent}%`,
        }}
      />
    </div>
  );
};
