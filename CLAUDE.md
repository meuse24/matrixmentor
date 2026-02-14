# MatrixMentor — Entwickler-Dokumentation

## Tech Stack
- **Astro 5** (Static Site Generator, Islands Architecture)
- **React 19** (Interaktive Komponenten als Islands)
- **TypeScript** (strict mode)
- **Tailwind CSS 4** (via `@tailwindcss/vite` Plugin, NICHT `@astrojs/tailwind`)
- **KaTeX** (Mathe-Formeln, server- und clientseitig)
- **Framer Motion** (Animationen)
- **nanostores** + `@nanostores/react` (Zustandsverwaltung, localStorage-Persistenz)

## Befehle
```bash
npm run dev       # Entwicklungsserver starten
npm run test      # Vitest-Tests ausführen
npm run lint      # Astro/Type-Checks
npm run build     # Produktions-Build erstellen
npm run preview   # Build-Vorschau starten
npx astro check   # TypeScript-Prüfung (0 Fehler, 0 Warnungen, 0 Hints erwartet)
```

## Projektstruktur
```
src/
├── layouts/Layout.astro          # Basis-Layout mit Nav + Footer
├── pages/
│   ├── index.astro               # Startseite mit Themenkarten + Fortschritt
│   ├── hintergrund.astro         # Quellen + Lehrplanbezug
│   ├── lektion/*.astro           # 8 Lektionsseiten (inkl. W2-Wirtschaftsmodellierung)
│   ├── ueben/[thema].astro       # Dynamische Übungsseiten (getStaticPaths)
│   └── ueberpruefung/w2.astro    # W2-Kompetenzüberprüfung
├── components/
│   ├── Nav.astro                 # Responsive Navigation (Schnellzugriffe + Lernpfadgruppen)
│   ├── LektionCard.astro         # Themenkarten mit getrennten Aktionen (Lektion/Übung)
│   ├── Formula.astro             # Serverseitiges KaTeX-Rendering
│   └── *.tsx                     # React Islands (Quiz, StepByStep, MatrixGrid, W2Assessment, etc.)
├── lib/
│   ├── matrix-ops.ts             # Matrix-Rechenoperationen + KaTeX-Formatierung
│   ├── exercises.ts              # Aufgabengenerierung pro Thema
│   ├── katex-render.ts           # Einheitliches Rendering für KaTeX + Mixed Text/Math
│   ├── w2-assessment.ts          # W2-Aufgabenpool für Überprüfungen
│   ├── curriculum-map.ts         # Lehrplanmapping + Quellen
│   ├── distractors.ts            # Plausible Falschantworten
│   ├── topics.ts                 # Themendefinitionen & Metadaten
│   └── store.ts                  # Fortschritt-Store (nanostores + localStorage)
└── styles/global.css             # Tailwind + KaTeX CSS Import + Theme-Farben
```

## Architektur-Hinweise

### Formel-Rendering
- **Astro-Seiten**: `Formula.astro` rendert KaTeX serverseitig
- **React Islands**: `katex-render.ts` handhabt reines KaTeX und gemischten Text/Mathe-Content
  - Strings ohne `$` → reines KaTeX (display mode)
  - Strings mit `$...$` → Text und Inline-KaTeX gemischt
  - `\\\\` → Zeilenumbrüche nur außerhalb von `$...$`
- Aufgaben-Strings in `exercises.ts` verwenden `$...$` für Math innerhalb von Text

### Übungssystem
- `exercises.ts` generiert Aufgaben clientseitig (zufällig)
- Enthält auch das Thema `wirtschaft` für HAK-W2-nahe Aufgaben (Stücklisten, Bedarf, Kosten)
- `distractors.ts` erzeugt plausible Falschantworten (Vorzeichenfehler, Off-by-One, etc.)
- `Quiz.tsx` zeigt MC-Antworten mit sofortigem Feedback
- `ExerciseGenerator.tsx` orchestriert Aufgaben, Punkte und Navigation
- Fortschritt wird in `localStorage` unter Key `matrixmentor-progress` gespeichert

### Überprüfungssystem
- `W2Assessment.tsx` führt eine feste Kompetenzüberprüfung über alle vier Handlungsdimensionen durch
- `w2-assessment.ts` liefert den Aufgabensatz inkl. Zuordnung zu Handlungsdimensionen
- Ergebnisdarstellung erfolgt als Gesamtpunktzahl + dimensionsbezogene Auswertung

### Navigation & Layout
- `Nav.astro` nutzt auf Desktop eine zweistufige Struktur: Schnellzugriffe + gruppierter Lernpfad (Basis/Vertiefung)
- Mobile-Menü enthält klar getrennte Sektionen (Schnellzugriff, Lernpfad) mit großen Touch-Zielen
- `Layout.astro` nutzt `max-w-screen-2xl` für bessere Platznutzung auf breiten Viewports

### Farbschema (definiert in global.css @theme)
- `--color-primary`: #1e3a5f (Dunkelblau)
- `--color-accent`: #f4d03f (Gold)
- `--color-success`: #2ecc71 (Grün = richtig)
- `--color-error`: #e74c3c (Rot = falsch)
- `--color-bg`: #0f1729 (Hintergrund)
