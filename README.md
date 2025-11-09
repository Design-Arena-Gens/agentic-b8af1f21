# Islandzki interaktywnie

Aplikacja webowa wspierająca naukę języka islandzkiego poprzez trzy typy interaktywnych ćwiczeń: fiszki, quiz wielokrotnego wyboru i zadania z luką.

## Wymagania wstępne

- Node.js 18+
- npm 9+

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja jest dostępna pod `http://localhost:3000`.

### Budowanie wersji produkcyjnej

```bash
npm run build
npm start
```

## Struktura

```
app/
  components/   # Elementy interfejsu
  data/         # Zestawy ćwiczeń
  globals.css   # Style globalne
  page.tsx      # Strona główna z sekcjami ćwiczeń
```

## Funkcjonalności

- Fiszki z możliwością odsłonięcia tłumaczenia i notatek fonetycznych.
- Quiz wielokrotnego wyboru z natychmiastową informacją zwrotną i automatycznym przechodzeniem do kolejnych pytań.
- Zadania uzupełniania luk osadzone w realnych zdaniach.
- Responsywny interfejs inspirowany kolorystyką Islandii.

## Dalsze rozwinięcia

- Dodanie sekcji z nagraniami audio do ćwiczenia wymowy.
- Rozszerzenie bazy słownictwa oraz klasyfikacja tematyczna.
- System punktów i zapisywanie postępów użytkownika.
