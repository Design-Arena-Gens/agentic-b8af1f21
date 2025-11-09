"use client";

import { useMemo, useState } from "react";
import { multipleChoiceQuestions } from "@/app/data/vocabulary";

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

type AnswerState = {
  selected?: string;
  correct?: boolean;
  explanation?: string;
};

export default function MultipleChoiceSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerState, setAnswerState] = useState<AnswerState>({});

  const question = multipleChoiceQuestions[currentIndex];
  const choices = useMemo(() => shuffle(question.choices), [question]);

  const handleChoice = (choice: string) => {
    const isCorrect = choice === question.answer;
    setAnswerState({
      selected: choice,
      correct: isCorrect,
      explanation: question.explanation
    });
    if (isCorrect) {
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % multipleChoiceQuestions.length);
        setAnswerState({});
      }, 1500);
    }
  };

  return (
    <section className="section-card">
      <span className="badge">Rozumienie</span>
      <h2>Quiz wielokrotnego wyboru</h2>
      <div className="progress-indicator">
        Pytanie {currentIndex + 1} / {multipleChoiceQuestions.length}
      </div>
      <p>{question.prompt}</p>
      <div className="choice-list">
        {choices.map((choice) => {
          const isSelected = choice === answerState.selected;
          const stateClass =
            isSelected && answerState.correct === true
              ? "correct"
              : isSelected && answerState.correct === false
              ? "incorrect"
              : "";
          return (
            <button
              key={choice}
              className={`choice-button ${stateClass}`}
              onClick={() => handleChoice(choice)}
              disabled={Boolean(answerState.selected && answerState.correct)}
            >
              {choice}
            </button>
          );
        })}
      </div>
      {answerState.selected && (
        <p className={`feedback ${answerState.correct ? "" : "error"}`}>
          {answerState.correct ? "Dobrze! " : "Spróbuj ponownie. "}
          {answerState.explanation}
        </p>
      )}
    </section>
  );
}
