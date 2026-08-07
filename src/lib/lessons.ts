import type { Subject } from "@/lib/mock-data";

export type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};

export type LessonStep = {
  heading: string;
  /** What Mochi says on this step. */
  body: string;
};

export type Lesson = {
  id: string;
  subject: Subject;
  title: string;
  minutes: number;
  goal: string;
  steps: LessonStep[];
  check: Question;
  cards: { front: string; back: string }[];
};

const L = (lesson: Lesson) => lesson;

export const lessons: Lesson[] = [
  L({
    id: "math-slope",
    subject: "Math",
    title: "Slope of a line",
    minutes: 6,
    goal: "Read slope from a graph and from two points.",
    steps: [
      {
        heading: "What slope means",
        body: "Slope is steepness: how far a line goes up (or down) for every step to the right. A slope of 2 means up 2 for every 1 across.",
      },
      {
        heading: "The formula",
        body: "For two points, slope = (y₂ − y₁) ÷ (x₂ − x₁). Subtract in the same order on top and bottom, or the sign flips.",
      },
      {
        heading: "Work one out",
        body: "Points (1, 3) and (4, 9): top = 9 − 3 = 6, bottom = 4 − 1 = 3, so slope = 6 ÷ 3 = 2. The line rises 2 for each step right.",
      },
      {
        heading: "Signs and flat lines",
        body: "Positive slope climbs left→right, negative slope falls, zero slope is flat, and a vertical line has undefined slope (you'd divide by 0).",
      },
    ],
    check: {
      prompt: "What is the slope through (2, 5) and (6, 13)?",
      options: ["2", "4", "8", "1/2"],
      answer: 0,
      explain: "(13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.",
    },
    cards: [
      { front: "Slope formula", back: "(y₂ − y₁) ÷ (x₂ − x₁)" },
      { front: "Slope of a horizontal line", back: "0" },
      { front: "Slope of a vertical line", back: "Undefined (divide by zero)" },
    ],
  }),
  // ... other lessons omitted for brevity in this commit; use lovable bundle to add more
];

export function lessonsFor(subject: Subject) {
  return lessons.filter((l) => l.subject === subject);
}

/** Subject test = the knowledge checks of that subject's lessons. */
export function testFor(subject: Subject): Question[] {
  return lessonsFor(subject).map((l) => l.check);
}
