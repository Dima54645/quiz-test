import { useState, useEffect, useMemo, useCallback } from "react";
import { Question } from "../components/Quiz.types";

const shuffleArray = <T>(array: T[]): T[] =>
  array
    .map((item) => [Math.random(), item] as [number, T])
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);

const useQuiz = (questions: Question[]) => {
  const getShuffledQuestions = useCallback(() => {
    return questions.map((q) => {
      const shuffledOptions = shuffleArray(q.options);
      const correctAnswer = q.options[q.correctIndex];

      return {
        ...q,
        options: shuffledOptions,
        correctIndex: shuffledOptions.indexOf(correctAnswer),
      };
    });
  }, [questions]);

  const [shuffledQuestions, setShuffledQuestions] =
    useState<Question[]>(getShuffledQuestions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answersCorrectness, setAnswersCorrectness] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setSelectedAnswer(
      answersCorrectness[currentIdx]
        ? shuffledQuestions[currentIdx].correctIndex
        : null
    );
  }, [currentIdx, answersCorrectness, shuffledQuestions]);

  const handleAnswerSelect = useCallback(
    (index: number) => setSelectedAnswer(index),
    []
  );

  const saveAnswer = useCallback(() => {
    if (selectedAnswer === null) return;
    setAnswersCorrectness((prev) => {
      const copy = [...prev];
      copy[currentIdx] =
        selectedAnswer === shuffledQuestions[currentIdx].correctIndex;
      return copy;
    });
  }, [currentIdx, selectedAnswer, shuffledQuestions]);

  const handleNext = useCallback(() => {
    if (selectedAnswer === null) return;
    saveAnswer();
    if (currentIdx === shuffledQuestions.length - 1) {
      setIsFinished(true);
    } else {
      setCurrentIdx((idx) => idx + 1);
    }
  }, [currentIdx, selectedAnswer, saveAnswer, shuffledQuestions.length]);

  const handleBack = useCallback(() => {
    if (currentIdx === 0) return;
    setCurrentIdx((idx) => idx - 1);
  }, [currentIdx]);

  const handleRestart = useCallback(() => {
    setShuffledQuestions(getShuffledQuestions());
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setAnswersCorrectness([]);
    setIsFinished(false);
  }, [getShuffledQuestions]);

  const progressPercent = useMemo(
    () =>
      ((isFinished ? shuffledQuestions.length + 1 : currentIdx + 1) /
        (shuffledQuestions.length + 1)) *
      100,
    [currentIdx, shuffledQuestions.length, isFinished]
  );

  const allCorrect = useMemo(
    () =>
      answersCorrectness.length === shuffledQuestions.length &&
      answersCorrectness.every(Boolean),
    [answersCorrectness, shuffledQuestions.length]
  );

  return {
    shuffledQuestions,
    currentIdx,
    selectedAnswer,
    answersCorrectness,
    isFinished,
    handleAnswerSelect,
    handleNext,
    handleBack,
    handleRestart,
    progressPercent,
    allCorrect,
  };
};

export default useQuiz;
