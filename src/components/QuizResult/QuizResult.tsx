import "../Quiz.css";

export const QuizResult = ({
  allCorrect,
  onRestart,
}: {
  allCorrect: boolean;
  onRestart: () => void;
}) => (
  <div style={{ textAlign: "center", marginTop: 50 }}>
    <h2 className="message-container">
      {allCorrect ? "Congratulation!" : "Try again..."}
    </h2>
    <div className="button-container2">
      <button onClick={onRestart}>Start</button>
    </div>
  </div>
);
