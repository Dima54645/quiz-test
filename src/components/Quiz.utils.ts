import { Question } from "./Quiz.types";

const shuffleArray = <T,>(array: T[]): T[] =>
  array
    .map((item) => [Math.random(), item] as [number, T])
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);

export const reshuffleQuestions = (questions: Question[]): Question[] =>
  questions.map((q) => {
    const shuffledOptions = shuffleArray(q.options);
    const correctAnswer = q.options[q.correctIndex];
    return {
      ...q,
      options: shuffledOptions,
      correctIndex: shuffledOptions.indexOf(correctAnswer),
    };
  });