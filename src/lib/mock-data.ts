export type Subject =
  | "Math"
  | "Science"
  | "Spanish"
  | "Computer Science"
  | "English Language Arts"
  | "History"
  | "Art"
  | "Public Speaking"
  | "Drama";

export const subjectTone: Record<Subject, string> = {
  Math: "bg-primary-soft text-primary",
  Science: "bg-success text-success-foreground",
  Spanish: "bg-warning text-warning-foreground",
  "Computer Science": "bg-accent text-accent-foreground",
  "English Language Arts": "bg-secondary text-secondary-foreground",
  History: "bg-warning text-warning-foreground",
  Art: "bg-secondary text-secondary-foreground",
  "Public Speaking": "bg-accent text-accent-foreground",
  Drama: "bg-primary-soft text-primary",
};

export const student = {
  name: "Student",
  gradeLevel: "8th Grade",
  curriculum: "Common Core · enVision Mathematics",
  tutor: "Encouraging Coach",
  streak: 12,
  xp: 2480,
  studyMinutesToday: 42,
  dailyGoalMinutes: 60,
};

export const todayClasses = [
  { time: "8:15 AM", subject: "Math" as Subject, room: "Algebra I · Rm 204" },
  { time: "9:40 AM", subject: "Science" as Subject, room: "Life Science · Lab B" },
  { time: "11:05 AM", subject: "English Language Arts" as Subject, room: "ELA · Rm 118" },
  { time: "1:20 PM", subject: "Spanish" as Subject, room: "Spanish I · Rm 302" },
];

export type Assignment = {
  id: string;
  title: string;
  subject: Subject;
  due: string;
  priority: "Low" | "Medium" | "High";
  done: boolean;
  dayOffset: number;
};

export const assignments: Assignment[] = [
  { id: "a1", title: "Linear equations worksheet", subject: "Math", due: "Today · 8 PM", priority: "High", done: false, dayOffset: 0 },
  { id: "a2", title: "Cell diagram labeling", subject: "Science", due: "Today · 11 PM", priority: "Medium", done: true, dayOffset: 0 },
  { id: "a3", title: "Read Ch. 7 + notes", subject: "English Language Arts", due: "Tomorrow", priority: "Medium", done: false, dayOffset: 1 },
  { id: "a4", title: "Verb conjugation set 3", subject: "Spanish", due: "Wed", priority: "Low", done: false, dayOffset: 2 },
  { id: "a5", title: "Loops practice lab", subject: "Computer Science", due: "Thu", priority: "High", done: false, dayOffset: 3 },
  { id: "a6", title: "Revolution timeline", subject: "History", due: "Fri", priority: "Medium", done: false, dayOffset: 4 },
  { id: "a7", title: "Still-life sketch", subject: "Art", due: "Fri", priority: "Low", done: false, dayOffset: 4 },
  { id: "a8", title: "Speech outline draft", subject: "Public Speaking", due: "Next Mon", priority: "Medium", done: false, dayOffset: 7 },
];

export const upcomingTests = [
  { id: "t1", subject: "Math" as Subject, date: "Thu, in 3 days", topics: ["Slope", "Systems of equations"], difficulty: "Medium", readiness: 64 },
  { id: "t2", subject: "Science" as Subject, date: "Mon, in 7 days", topics: ["Cell organelles", "Osmosis"], difficulty: "Hard", readiness: 38 },
  { id: "t3", subject: "History" as Subject, date: "in 12 days", topics: ["Industrial Revolution"], difficulty: "Easy", readiness: 81 },
];

export const grades = [
  { subject: "Math" as Subject, letter: "A-", percent: 91, trend: +3 },
  { subject: "Science" as Subject, letter: "B+", percent: 88, trend: -2 },
  { subject: "English Language Arts" as Subject, letter: "A", percent: 95, trend: +1 },
  { subject: "Spanish" as Subject, letter: "B", percent: 84, trend: +4 },
  { subject: "Computer Science" as Subject, letter: "A", percent: 97, trend: +2 },
  { subject: "History" as Subject, letter: "B-", percent: 81, trend: -1 },
];

export const tutors = [
  { id: "patient", name: "Patient Teacher", blurb: "Slow, thorough, never rushes a step." },
  { id: "coach", name: "Encouraging Coach", blurb: "High-energy cheerleading with clear goals." },
  { id: "fast", name: "Fast Tutor", blurb: "Short, direct answers for quick reviews." },
  { id: "socratic", name: "Socratic Guide", blurb: "Answers with questions to build reasoning." },
  { id: "fun", name: "Fun Tutor", blurb: "Playful analogies and mini-games." },
  { id: "scholar", name: "Advanced Scholar", blurb: "Deep, rigorous, challenge-first explanations." },
];

export const themePacks = [
  { id: "pastel", name: "Pastel", swatches: ["bg-primary-soft", "bg-secondary", "bg-accent"] },
  { id: "bunny", name: "Bunny", swatches: ["bg-secondary", "bg-primary-soft", "bg-background"] },
  { id: "cat", name: "Cat", swatches: ["bg-warning", "bg-muted", "bg-accent"] },
  { id: "teddy", name: "Teddy Bear", swatches: ["bg-warning", "bg-secondary", "bg-muted"] },
  { id: "fox", name: "Fox", swatches: ["bg-warning", "bg-primary-soft", "bg-success"] },
  { id: "minimal", name: "Minimal", swatches: ["bg-muted", "bg-border", "bg-background"] },
];

export const learnSubjects: { subject: Subject; blurb: string; lessons: number; mastery: number }[] = [
  { subject: "Math", blurb: "Algebra, geometry, and problem solving", lessons: 42, mastery: 72 },
  { subject: "Science", blurb: "Life, earth, and physical science", lessons: 38, mastery: 61 },
  { subject: "Spanish", blurb: "Vocabulary, grammar, conversation", lessons: 30, mastery: 55 },
  { subject: "Computer Science", blurb: "Logic, loops, and first programs", lessons: 26, mastery: 88 },
  { subject: "English Language Arts", blurb: "Reading, writing, and analysis", lessons: 34, mastery: 79 },
  { subject: "History", blurb: "Eras, causes, and consequences", lessons: 28, mastery: 64 },
  { subject: "Art", blurb: "Drawing fundamentals and color", lessons: 18, mastery: 47 },
  { subject: "Public Speaking", blurb: "Confidence, structure, delivery", lessons: 14, mastery: 33 },
  { subject: "Drama", blurb: "Scene work and character craft", lessons: 12, mastery: 21 },
];

export const seasonalChallenge = {
  season: "Summer",
  title: "Study Adventure Challenge",
  endsIn: "9 days left",
  progress: 68,
  tasks: [
    { label: "Finish 20 homework assignments", current: 15, target: 20 },
    { label: "Study for 10 hours", current: 7, target: 10 },
    { label: "Complete 8 quizzes", current: 6, target: 8 },
    { label: "Maintain a 14-day streak", current: 12, target: 14 },
    { label: "Use AI tutor 15 times", current: 11, target: 15 },
  ],
  rewards: [
    { name: "Explorer Badge", detail: "Seasonal badge" },
    { name: "Mochi: Summer Outfit", detail: "Exclusive mascot outfit" },
    { name: "Sunbeam Sticker Pack", detail: "6 collectible stickers" },
    { name: "2x XP Weekend", detail: "XP boost" },
  ],
};

export const achievements = [
  { name: "Week One", detail: "7-day streak" },
  { name: "Quiz Whiz", detail: "10 quizzes passed" },
  { name: "Flash Master", detail: "100 cards mastered" },
  { name: "Early Bird", detail: "Studied before 8 AM" },
];
