"use client";

import { useState } from "react";
import { gapExercises } from "@/app/data/vocabulary";

export default function GapFillSection() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const exercise = gapExercises[current];

  const handleSelect = (option: string) => {
    setSelected(option);
    if (option === exercise.correct) {
      setFeedback("Świetnie! To poprawna forma.");
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % gapExercises.length);
        setSelected(null);
        setFeedback(null);
      }, 1500);
    } else {
      setFeedback(`Jeszcze nie. Podpowiedź: ${exercise.tip}`);
    }
  };

  const parts = exercise.sentence.split(" ");
  parts[exercise.missingIndex] = selected ?? "_____";

  return (
    <section className="section-card">
      <span className="badge">Gramatyka</span>
      <h2>Uzupełnij lukę</h2>
      <p>Zaznacz poprawną formę czasownika lub rzeczownika, aby zdanie było poprawne.</p>
      <p style={{ fontSize: "1.2rem", fontWeight: 600 }}>
        {parts.join(" ")}
      </p>
      <div className="gap-options">
        {exercise.options.map((option) => (
          <button
            key={option}
            className={`gap-chip ${selected === option ? "selected" : ""}`}
            onClick={() => handleSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && (
        <p className={`feedback ${feedback.startsWith("Jeszcze") ? "error" : ""}`}>
          {feedback}
        </p>
      )}
    </section>
  );
}
