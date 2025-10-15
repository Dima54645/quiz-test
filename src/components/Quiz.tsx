import { Question } from "./Quiz.types";
import "./Quiz.css";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { NavigationButtons } from "./NavigationButtons";
import { QuizResult } from "./QuizResult";
import useQuiz from "../hooks/useQuiz";

const questions: Question[] = require("../data/questions.json");

const Quiz = () => {
  const {
    shuffledQuestions,
    currentIdx,
    selectedAnswer,
    isFinished,
    handleAnswerSelect,
    handleNext,
    handleBack,
    handleRestart,
    progressPercent,
    allCorrect,
  } = useQuiz(questions);

  return (
    <div className="quiz-container">
      <div className="menu">
        <img
          className="menu-icon"
          src={
            "https://webdesignprojects.spbu.ru/fall_term23/evtushenko/img/Hamburger_icon.svg.png"
          }
          alt=""
        />
      </div>
      <div className="personal-information">Personal information</div>

      <ProgressBar
        progressPercent={progressPercent}
        isFinished={isFinished}
        allCorrect={allCorrect}
      />

      {!isFinished ? (
        <>
          <QuestionCard
            question={shuffledQuestions[currentIdx].question}
            options={shuffledQuestions[currentIdx].options}
            selectedAnswer={selectedAnswer}
            onSelect={handleAnswerSelect}
          />
          <NavigationButtons
            currentIdx={currentIdx}
            selectedAnswer={selectedAnswer}
            onBack={handleBack}
            onNext={handleNext}
          />
        </>
      ) : (
        <QuizResult allCorrect={allCorrect} onRestart={handleRestart} />
      )}
    </div>
  );
};

export default Quiz;
