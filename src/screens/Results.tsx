import { useEffect, useState } from "react";
import { puzzleNumber } from "../game/daily";
import type { Progress } from "../types";

interface Props {
  results: boolean[];
  progress: Progress;
  streak: number;
  onHome: () => void;
}

function timeUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const s = Math.floor((midnight.getTime() - now.getTime()) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

export function Results({ results, progress, streak, onHome }: Props) {
  const [countdown, setCountdown] = useState(timeUntilMidnight);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setCountdown(timeUntilMidnight()), 1000);
    return () => clearInterval(t);
  }, []);

  const score = results.filter(Boolean).length;
  const grid = results.map((r) => (r ? "🟩" : "🟥")).join("");
  const played = Object.keys(progress.history).length;

  const share = async () => {
    await navigator.clipboard.writeText(`Daily Driver No. ${puzzleNumber()} ${score}/${results.length}\n${grid}`);
    setCopied(true);
  };

  return (
    <section className="results">
      <button className="icon-btn close" onClick={onHome} title="Close">✕</button>
      <h2>{score === results.length ? "Perfect!" : score >= 3 ? "Nice work!" : "Keep at it!"}</h2>
      <div className="score">{score}/{results.length}</div>
      <div className="grid">{grid}</div>

      <div className="stats">
        <div><b>{played}</b><span>Played</span></div>
        <div><b>{streak}</b><span>Current streak</span></div>
        <div><b>{progress.maxStreak}</b><span>Max streak</span></div>
      </div>

      <div className="next">
        <span>Next puzzle in</span>
        <b>{countdown}</b>
      </div>
      <button className="btn primary" onClick={share}>{copied ? "Copied!" : "Share"}</button>
    </section>
  );
}
