import { useEffect, useState } from "react";
import type { Progress } from "../types";
import { todayKey } from "./daily";

const KEY = "dailydriver-progress";
const EMPTY: Progress = { streak: 0, maxStreak: 0, lastPlayed: null, history: {} };

function load(): Progress {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return EMPTY;
  }
}

const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress));
  }, [progress]);

  const today = todayKey();
  // Streak is still alive if you played today or yesterday.
  const streak = progress.lastPlayed && daysBetween(progress.lastPlayed, today) <= 1 ? progress.streak : 0;

  const saveToday = (results: boolean[]) => {
    setProgress((p) => {
      if (p.history[today]) return p;
      const newStreak = streak + 1;
      return {
        streak: newStreak,
        maxStreak: Math.max(p.maxStreak, newStreak),
        lastPlayed: today,
        history: { ...p.history, [today]: results },
      };
    });
  };

  return { progress, streak, todayResults: progress.history[today], saveToday };
}
