"use client";

import { useState } from "react";
import { flashcards } from "@/app/data/vocabulary";

type RevealedMap = Record<number, boolean>;

export default function FlashcardsSection() {
  const [revealed, setRevealed] = useState<RevealedMap>({});

  const toggleCard = (index: number) => {
    setRevealed((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <section className="section-card">
      <span className="badge">Słownictwo</span>
      <h2>Islandzkie fiszki tematyczne</h2>
      <p>Dotknij fiszki, aby zobaczyć tłumaczenie i krótką notatkę wymowy.</p>
      <div className="flashcard-grid">
        {flashcards.map((card, index) => {
          const isRevealed = revealed[index];
          return (
            <button
              key={card.icelandic}
              className="flashcard"
              onClick={() => toggleCard(index)}
              aria-pressed={isRevealed}
            >
              <div className="icelandic">{card.icelandic}</div>
              {isRevealed ? (
                <div>
                  <div className="translation">{card.translation}</div>
                  {card.note && <small>{card.note}</small>}
                </div>
              ) : (
                <small>Dotknij, aby odkryć znaczenie</small>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
