# MatrixMentor

Interaktive Lernplattform für Matrizenrechnung — mit Fokus auf Matura-Niveau und HAK Digital Business (W2).

## Features

- **8 Lektionen** mit steigender Schwierigkeit: Grundlagen, Addition, Skalarmultiplikation, Matrixmultiplikation, wirtschaftliche Modellierung (W2), Determinanten, Inverse Matrix, Lineare Gleichungssysteme
- **W2-Erweiterung (HAK Digital Business)**: Wirtschaftliche Matrixmodellierung mit Stücklisten-/Bedarfsmatrizen
- **Schritt-für-Schritt-Erklärungen** mit animierten Übergängen
- **Interaktive Matrix-Visualisierungen** mit farblicher Hervorhebung
- **Übungsaufgaben** mit zufälliger Generierung und Multiple-Choice-Korrektur
- **Kompetenzüberprüfung W2** mit Auswertung je Handlungsdimension
- **Responsive Menüstruktur** mit Schnellzugriffen und gruppiertem Lernpfad (Basis/Vertiefung)
- **Quellen & Hintergrund** mit Lehrplan-Mapping und verlinkten Referenzen
- **Plausible Falschantworten** die typische Rechenfehler simulieren (Vorzeichenfehler, Vertauschungen)
- **Sofortiges Feedback** mit Erklärung nach jeder Antwort
- **Fortschritts-Tracking** mit localStorage-Persistenz
- **Mathe-Formeln** gerendert mit KaTeX

## Tech Stack

| Technologie | Zweck |
|---|---|
| Astro 5 | Static Site Generator mit Islands Architecture |
| React 19 | Interaktive Komponenten |
| TypeScript | Typsicherheit |
| Tailwind CSS 4 | Styling |
| KaTeX | Mathe-Formeln |
| Framer Motion | Animationen |
| nanostores | Leichtgewichtiger State |

## Erste Schritte

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# Tests
npm run test

# Lint/Type-Check
npm run lint

# Produktions-Build
npm run build

# Build-Vorschau
npm run preview

# TypeScript-Prüfung
npx astro check
```

## Themenübersicht

| # | Thema | Schwierigkeit |
|---|-------|--------------|
| 1 | Grundlagen (Dimensionen, Typen, Notation) | ⭐ |
| 2 | Addition & Subtraktion | ⭐ |
| 3 | Skalarmultiplikation | ⭐ |
| 4 | Matrixmultiplikation (Zeile × Spalte) | ⭐⭐ |
| 5 | Wirtschaftliche Modellierung (W2) | ⭐⭐ |
| 6 | Determinanten (2×2, 3×3 Sarrus) | ⭐⭐ |
| 7 | Inverse Matrix | ⭐⭐⭐ |
| 8 | Lineare Gleichungssysteme (Gauß) | ⭐⭐⭐ |

## Lektionsaufbau

Jede Lektion folgt dem Schema:
1. **Motivation** — Alltagsbeispiel
2. **Visuell** — Animierte Darstellung mit interaktiver Matrix-Visualisierung
3. **Formal** — Mathematische Definition mit KaTeX-Formeln
4. **Schritt für Schritt** — Durchgerechnetes Beispiel mit animierten Übergängen
5. **Übung** — Generierte Aufgaben mit Multiple-Choice-Korrektur
6. **Interpretation** — Bedeutung der Ergebnisse im fachlichen Kontext (insb. W2)

## Navigation & Aufbau

- **Desktop**: Schnellzugriffe + gruppierter Lernpfad (Basis/Vertiefung) direkt in der Navigation
- **Mobile**: kompaktes Menü mit großen Touch-Zielen und klarer Abschnittsstruktur
- **Startseite**: Hero + Schnellstart-Karten + breit genutztes Themenraster für große Displays
- **Direkte Einstiege**: `W2-Kompetenzüberprüfung` und `Quellen & Hintergrund`

## Projektstruktur

```
src/
├── layouts/Layout.astro        # Basis-Layout
├── pages/
│   ├── index.astro             # Startseite mit Themenkarten
│   ├── hintergrund.astro       # Quellen + Lehrplanbezug
│   ├── lektion/*.astro         # 8 Lektionsseiten
│   ├── ueben/[thema].astro     # Dynamische Übungsseiten
│   └── ueberpruefung/w2.astro  # W2-Kompetenzüberprüfung
├── components/
│   ├── Nav.astro               # Navigation
│   ├── LektionCard.astro       # Themenkarte
│   ├── Formula.astro           # KaTeX-Wrapper (serverseitig)
│   ├── MatrixGrid.tsx          # Matrix-Visualisierung
│   ├── StepByStep.tsx          # Schritt-für-Schritt-Erklärung
│   ├── Quiz.tsx                # Multiple-Choice-Quiz
│   ├── ExerciseGenerator.tsx   # Aufgabengenerator
│   ├── W2Assessment.tsx        # Kompetenzüberprüfung
│   ├── ProgressBar.tsx         # Fortschrittsanzeige
│   └── MatrixInput.tsx         # Matrix-Eingabefeld
├── lib/
│   ├── matrix-ops.ts           # Rechenoperationen
│   ├── exercises.ts            # Aufgabengenerierung
│   ├── katex-render.ts         # Einheitliches Mathe-Rendering (inkl. Mixed-Parser)
│   ├── w2-assessment.ts        # W2-Aufgabenpool für Überprüfung
│   ├── curriculum-map.ts       # Lehrplan-Mapping und Quellen
│   ├── distractors.ts          # Falschantworten
│   ├── topics.ts               # Themendefinitionen
│   └── store.ts                # Fortschritt-Store
└── styles/global.css           # Tailwind + KaTeX + Theme
```
