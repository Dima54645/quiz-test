import "../Quiz.css";

export const NavigationButtons = ({
  currentIdx,
  selectedAnswer,
  onBack,
  onNext,
}: {
  currentIdx: number;
  selectedAnswer: number | null;
  onBack: () => void;
  onNext: () => void;
}) => (
  <div className="button-container">
    <button
      onClick={onBack}
      disabled={currentIdx === 0}
      style={{ marginLeft: "80px" }}
    >
      Back
    </button>
    <button
      onClick={onNext}
      disabled={selectedAnswer === null}
      style={{ marginRight: "80px" }}
    >
      Next
    </button>
  </div>
);
