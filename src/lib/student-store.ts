import { useSyncExternalStore } from "react";
import type { Subject } from "@/lib/mock-data";

export type Priority = "Low" | "Medium" | "High";

export type Homework = {
  id: string;
  title: string;
  subject: Subject;
  /** ISO date: YYYY-MM-DD */
  due: string;
  notes: string;
  priority: Priority;
  done: boolean;
};

export type ClassPeriod = { period: string; name: string; time: string };

/** Leitner-box flashcard used by the spaced-repetition reviewer. */
export type Flashcard = {
  id: string;
  subject: Subject;
  front: string;
  back: string;
  /** 1 = new, 5 = mastered. Review gaps grow with the box. */
  box: number;
  /** ISO date the card is next due. */
  dueOn: string;
};

export type StudentProfile = {
  email: string;
  username: string;
  fullName: string;
  grade: string;
  curriculum: string;
  curriculumFile: string;
  tutor: string;
  mode: "light" | "dark" | "system";
  theme: string;
  notifications: boolean;
  schedule: ClassPeriod[];
  onboarded: boolean;
};

export type StudentState = {
  profile: StudentProfile;
  homework: Homework[];
  flashcards: Flashcard[];
  /** lessonId -> completed */
  lessons: Record<string, boolean>;
  /** subject -> best test percent */
  testScores: Record<string, number>;
  coins: number;
  xp: number;
  /** Purchased shop item ids. */
  inventory: string[];
  /** Equipped Mochi item ids. */
  equipped: string[];
};

const STORAGE_KEY = "studysync.state.v2";

const EMPTY: StudentState = {
  profile: {
    email: "",
    username: "",
    fullName: "",
    grade: "",
    curriculum: "",
    curriculumFile: "",
    tutor: "Encouraging Coach",
    mode: "system",
    theme: "pastel",
    notifications: true,
    schedule: [],
    onboarded: false,
  },
  homework: [],
  flashcards: [],
  lessons: {},
  testScores: {},
  coins: 0,
  xp: 0,
  inventory: [],
  equipped: [],
};

let state: StudentState = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
}

function commit(next: StudentState) {
  state = next;
  persist();
  emit();
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("studysync.state.v1");
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentState>;
      state = {
        ...EMPTY,
        ...parsed,
        profile: { ...EMPTY.profile, ...(parsed.profile ?? {}) },
        homework: Array.isArray(parsed.homework) ? parsed.homework : [],
        flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : [],
        lessons: parsed.lessons ?? {},
        testScores: parsed.testScores ?? {},
        inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
        equipped: Array.isArray(parsed.equipped) ? parsed.equipped : [],
      };
      emit();
    }
  } catch {
    /* ignore malformed state */
  }
}

function subscribe(listener: () => void) {
  hydrate();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStudent(): StudentState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );
}

export function saveProfile(patch: Partial<StudentProfile>) {
  commit({ ...state, profile: { ...state.profile, ...patch } });
}

export function addHomework(item: Omit<Homework, "id" | "done">) {
  const entry: Homework = { ...item, id: newId("hw"), done: false };
  commit({ ...state, homework: [...state.homework, entry] });
}

export function toggleHomework(id: string) {
  const item = state.homework.find((h) => h.id === id);
  const reward = item && !item.done ? { coins: 5, xp: 20 } : { coins: 0, xp: 0 };
  commit({
    ...state,
    coins: state.coins + reward.coins,
    xp: state.xp + reward.xp,
    homework: state.homework.map((h) => (h.id === id ? { ...h, done: !h.done } : h)),
  });
}

export function removeHomework(id: string) {
  commit({ ...state, homework: state.homework.filter((h) => h.id !== id) });
}

/* ---------------- Rewards ---------------- */

export function earn(coins: number, xp = coins * 4) {
  commit({ ...state, coins: state.coins + coins, xp: state.xp + xp });
}

export function buyItem(id: string, price: number) {
  if (state.inventory.includes(id) || state.coins < price) return false;
  commit({
    ...state,
    coins: state.coins - price,
    inventory: [...state.inventory, id],
    equipped: [...state.equipped, id],
  });
  return true;
}

export function toggleEquip(id: string) {
  if (!state.inventory.includes(id)) return;
  commit({
    ...state,
    equipped: state.equipped.includes(id)
      ? state.equipped.filter((i) => i !== id)
      : [...state.equipped, id],
  });
}

/* ---------------- Lessons & tests ---------------- */

export function completeLesson(lessonId: string) {
  if (state.lessons[lessonId]) return;
  commit({
    ...state,
    lessons: { ...state.lessons, [lessonId]: true },
    coins: state.coins + 10,
    xp: state.xp + 50,
  });
}

export function recordTestScore(subject: string, percent: number) {
  const best = Math.max(state.testScores[subject] ?? 0, percent);
  commit({
    ...state,
    testScores: { ...state.testScores, [subject]: best },
    coins: state.coins + Math.round(percent / 10),
    xp: state.xp + percent,
  });
}

/* ---------------- Flashcards (Leitner spaced repetition) ---------------- */

const BOX_GAP_DAYS = [0, 1, 2, 4, 7, 14];

function shiftDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return isoDay(d);
}

export function addFlashcards(cards: { subject: Subject; front: string; back: string }[]) {
  const today = isoDay(new Date());
  const existing = new Set(state.flashcards.map((c) => `${c.subject}|${c.front}`));
  const fresh = cards
    .filter((c) => !existing.has(`${c.subject}|${c.front}`))
    .map<Flashcard>((c) => ({ ...c, id: newId("fc"), box: 1, dueOn: today }));
  if (fresh.length === 0) return 0;
  commit({ ...state, flashcards: [...state.flashcards, ...fresh] });
  return fresh.length;
}

export function reviewFlashcard(id: string, remembered: boolean) {
  commit({
    ...state,
    coins: state.coins + (remembered ? 1 : 0),
    xp: state.xp + (remembered ? 5 : 2),
    flashcards: state.flashcards.map((c) => {
      if (c.id !== id) return c;
      const box = remembered ? Math.min(5, c.box + 1) : 1;
      return { ...c, box, dueOn: shiftDays(BOX_GAP_DAYS[box] ?? 1) };
    }),
  });
}

export function removeFlashcard(id: string) {
  commit({ ...state, flashcards: state.flashcards.filter((c) => c.id !== id) });
}

export function dueFlashcards(cards: Flashcard[]) {
  const today = isoDay(new Date());
  return cards.filter((c) => c.dueOn <= today);
}

/* ---------------- Helpers ---------------- */

function newId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

/** Local YYYY-MM-DD for a Date. */
export function isoDay(date: Date) {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, "0");
  const d = `${date.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function displayName(profile: StudentProfile) {
  return profile.fullName.trim() || "friend";
}

export function gradeLabel(profile: StudentProfile) {
  return profile.grade.trim() || "Grade not set";
}

export function levelFromXp(xp: number) {
  const level = Math.floor(xp / 500) + 1;
  const into = xp % 500;
  return { level, into, percent: Math.round((into / 500) * 100) };
}

export function formatDue(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
