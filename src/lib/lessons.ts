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
  L({
    id: "math-percent-change",
    subject: "Math",
    title: "Percent change",
    minutes: 5,
    goal: "Compute percent increase and decrease from values.",
    steps: [
      { heading: "Understanding percent change", body: "Percent change compares the difference to the original amount. Positive means increase, negative means decrease." },
      { heading: "Formula", body: "Percent change = (new − original) ÷ original × 100%. Always divide by the original value." },
      { heading: "Example", body: "Original 50, new 75: change = 25, percent = 25 ÷ 50 × 100% = 50%." },
    ],
    check: {
      prompt: "A shirt was $40 and is now $30. What's the percent change?",
      options: ["25% decrease", "33.3% decrease", "10% decrease", "20% decrease"],
      answer: 0,
      explain: "Change = −10. Percent = −10 ÷ 40 = −0.25 → 25% decrease.",
    },
    cards: [
      { front: "Percent change formula", back: "(new − original) ÷ original × 100%" },
      { front: "Decrease vs increase", back: "Negative percent = decrease, positive = increase" },
    ],
  }),
  L({
    id: "science-photosynthesis",
    subject: "Science",
    title: "Photosynthesis basics",
    minutes: 6,
    goal: "Describe the inputs and outputs of photosynthesis.",
    steps: [
      { heading: "What is photosynthesis?", body: "Plants convert light energy into chemical energy, making sugars from carbon dioxide and water." },
      { heading: "Main ingredients", body: "Inputs: sunlight, carbon dioxide, water. Outputs: glucose (sugar) and oxygen." },
      { heading: "Where it happens", body: "Photosynthesis occurs in chloroplasts, using chlorophyll to capture light." },
    ],
    check: {
      prompt: "Which of these is an output of photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Water vapor"],
      answer: 0,
      explain: "Photosynthesis releases oxygen as a byproduct while consuming CO₂ and water." ,
    },
    cards: [
      { front: "Inputs of photosynthesis", back: "Sunlight, CO₂, H₂O" },
      { front: "Photosynthesis output", back: "Glucose + O₂" },
    ],
  }),
  L({
    id: "english-subject-verb",
    subject: "English",
    title: "Subject-verb agreement",
    minutes: 4,
    goal: "Match singular/plural subjects with correct verbs.",
    steps: [
      { heading: "Singular subjects", body: "Use singular verbs with singular subjects: 'She walks' not 'She walk'." },
      { heading: "Plural subjects", body: "Use plural verbs with plural subjects: 'They walk' not 'They walks'." },
      { heading: "Tricky cases", body: "Ignore intervening phrases: 'The list of items is/are' → use 'is' because the subject is 'list'." },
    ],
    check: {
      prompt: "Which is correct?",
      options: ["The team are winning.", "The team is winning.", "The team am winning.", "The team be winning."],
      answer: 1,
      explain: "'Team' is a collective noun treated here as singular, so 'is' is correct." ,
    },
    cards: [
      { front: "Singular verb", back: "Add -s for present simple he/she/it" },
      { front: "Plural verb", back: "Base form for plural subjects" },
    ],
  }),
];

export function lessonsFor(subject: Subject) {
  return lessons.filter((l) => l.subject === subject);
}

/** Subject test = the knowledge checks of that subject's lessons. */
export function testFor(subject: Subject): Question[] {
  return lessonsFor(subject).map((l) => l.check);
}
