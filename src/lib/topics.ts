export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: number; // 1-3 stars
  prerequisites: string[];
  icon: string;
  href: string;
  exerciseHref: string;
}

export const topics: Topic[] = [
  {
    id: 'grundlagen',
    title: 'Grundlagen',
    description: 'Was ist eine Matrix? Dimensionen, Typen und Notation.',
    difficulty: 1,
    prerequisites: [],
    icon: '📐',
    href: '/lektion/grundlagen',
    exerciseHref: '/ueben/grundlagen',
  },
  {
    id: 'addition',
    title: 'Addition & Subtraktion',
    description: 'Matrizen elementweise addieren und subtrahieren.',
    difficulty: 1,
    prerequisites: ['grundlagen'],
    icon: '➕',
    href: '/lektion/addition',
    exerciseHref: '/ueben/addition',
  },
  {
    id: 'skalar',
    title: 'Skalarmultiplikation',
    description: 'Eine Matrix mit einer Zahl multiplizieren.',
    difficulty: 1,
    prerequisites: ['grundlagen'],
    icon: '✖️',
    href: '/lektion/skalar',
    exerciseHref: '/ueben/skalar',
  },
  {
    id: 'multiplikation',
    title: 'Matrixmultiplikation',
    description: 'Zwei Matrizen miteinander multiplizieren — Zeile mal Spalte.',
    difficulty: 2,
    prerequisites: ['grundlagen', 'addition', 'skalar'],
    icon: '🔢',
    href: '/lektion/multiplikation',
    exerciseHref: '/ueben/multiplikation',
  },
  {
    id: 'wirtschaft',
    title: 'Wirtschaftliche Modellierung (W2)',
    description: 'Stücklisten, Gozinto-Ideen und Bedarfsmatrizen für HAK Digital Business.',
    difficulty: 2,
    prerequisites: ['multiplikation'],
    icon: '🏭',
    href: '/lektion/wirtschaft',
    exerciseHref: '/ueben/wirtschaft',
  },
  {
    id: 'determinante',
    title: 'Determinanten',
    description: 'Determinanten von 2×2- und 3×3-Matrizen berechnen (Sarrus).',
    difficulty: 2,
    prerequisites: ['grundlagen', 'multiplikation'],
    icon: '📊',
    href: '/lektion/determinante',
    exerciseHref: '/ueben/determinante',
  },
  {
    id: 'inverse',
    title: 'Inverse Matrix',
    description: 'Die inverse Matrix berechnen und ihre Bedeutung verstehen.',
    difficulty: 3,
    prerequisites: ['determinante'],
    icon: '🔄',
    href: '/lektion/inverse',
    exerciseHref: '/ueben/inverse',
  },
  {
    id: 'lgs',
    title: 'Lineare Gleichungssysteme',
    description: 'LGS mit dem Gauß-Algorithmus lösen.',
    difficulty: 3,
    prerequisites: ['multiplikation', 'inverse'],
    icon: '⚙️',
    href: '/lektion/lgs',
    exerciseHref: '/ueben/lgs',
  },
];

export function getTopicById(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}
