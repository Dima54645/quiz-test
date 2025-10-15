import "../Quiz.css";

export const QuestionCard = ({
  question,
  options,
  selectedAnswer,
  onSelect,
}: {
  question: string;
  options: string[];
  selectedAnswer: number | null;
  onSelect: (index: number) => void;
}) => (
  <>
    <h2 className="question">{question}</h2>
    <form>
      {options.map((opt, i) => (
        <div key={i} className="anwers-container">
          <label>
            <input
              type="radio"
              name="option"
              value={i}
              checked={selectedAnswer === i}
              onChange={() => onSelect(i)}
            />
            {opt}
          </label>
        </div>
      ))}
    </form>
  </>
);
