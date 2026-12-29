import { DISTRACTORS, PARTS } from "../data/parts";
import type { Question } from "../types";

export const QUESTIONS_PER_DAY = 5;
const LAUNCH_DATE = "2026-12-28"; // Puzzle No. 1

/** Local date as YYYY-MM-DD. */
export const todayKey = (d = new Date()) => d.toLocaleDateString("en-CA");

/** "Mon Dec 28" */
export const prettyDate = (d = new Date()) =>
  d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).replace(",", "");

export const puzzleNumber = (key = todayKey()) =>
  Math.round((Date.parse(key) - Date.parse(LAUNCH_DATE)) / 86_400_000) + 1;

// Seeded random so everyone gets the same puzzle on the same day.
function seededRandom(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * No repeats: parts are dealt out in a fixed shuffled order, 5 per day, until
 * every part has been used once (one "cycle"). Then a new cycle starts with a
 * fresh shuffle. 35 parts / 5 per day = 7-day cycle.
 */
export function dailyParts(key = todayKey()) {
  const daysPerCycle = Math.floor(PARTS.length / QUESTIONS_PER_DAY);
  const day = puzzleNumber(key) - 1;
  const cycle = Math.floor(day / daysPerCycle);
  const slot = mod(day, daysPerCycle);
  const order = shuffle(PARTS, seededRandom(`cycle-${cycle}`));
  return order.slice(slot * QUESTIONS_PER_DAY, (slot + 1) * QUESTIONS_PER_DAY);
}

export function dailyQuestions(key = todayKey()): Question[] {
  const rand = seededRandom(key);
  return dailyParts(key).map((part) => {
    const wrongPool = [...PARTS.filter((p) => p.id !== part.id).map((p) => p.name), ...DISTRACTORS];
    const wrong = shuffle(wrongPool, rand).slice(0, 3);
    return { part, options: shuffle([part.name, ...wrong], rand) };
  });
}
