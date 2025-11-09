import FlashcardsSection from "@/app/components/FlashcardsSection";
import GapFillSection from "@/app/components/GapFillSection";
import MultipleChoiceSection from "@/app/components/MultipleChoiceSection";

export default function HomePage() {
  return (
    <main>
      <div className="container">
        <header style={{ marginBottom: "2rem" }}>
          <h1>Islandzki interaktywnie</h1>
          <p style={{ maxWidth: "720px" }}>
            Zanurz się w języku islandzkim dzięki interaktywnym ćwiczeniom: fiszkom,
            quizom i zadaniom z luką. Aplikacja automatycznie podsuwa kolejne zadania
            i udziela wskazówek po islandzku i polsku.
          </p>
        </header>
        <div className="grid">
          <FlashcardsSection />
          <MultipleChoiceSection />
          <GapFillSection />
        </div>
        <footer>
          Źródło słownictwa: podręczniki &quot;Íslenska fyrir alla&quot; oraz islandzkie codzienne zwroty.
        </footer>
      </div>
    </main>
  );
}
