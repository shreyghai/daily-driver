import { useCallback, useEffect, useMemo, useState } from "react";
import { dailyQuestions } from "../game/daily";

interface Props {
  onDone: (results: boolean[]) => void;
  onQuit: () => void;
}

export function Play({ onDone, onQuit }: Props) {
  const questions = useMemo(() => dailyQuestions(), []);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  const q = questions[index];
  const isCorrect = picked === q.part.name;

  const pick = useCallback(
    (option: string) => {
      if (picked) return;
      setPicked(option);
      setResults((r) => [...r, option === q.part.name]);
    },
    [picked, q],
  );

  const next = useCallback(() => {
    if (index + 1 >= questions.length) return onDone(results);
    setIndex(index + 1);
    setPicked(null);
  }, [index, questions.length, results, onDone]);

  // Keyboard: 1-4 to answer, Enter to continue.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (!picked && n >= 1 && n <= q.options.length) pick(q.options[n - 1]);
      else if (picked && e.key === "Enter") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [picked, q, pick, next]);

  return (
    <section className="play">
      <div className="play-top">
        <button className="icon-btn" onClick={onQuit} title="Back">←</button>
        <div className="dots">
          {questions.map((_, i) => (
            <span key={i} className={`dot ${i < results.length ? (results[i] ? "good" : "bad") : i === index ? "current" : ""}`} />
          ))}
        </div>
        <span className="count">{index + 1}/{questions.length}</span>
      </div>

      <div className="part-image">
        {q.part.photo ? <img src={`${import.meta.env.BASE_URL}${q.part.photo}`} alt="Mystery car part" /> : q.part.art}
      </div>

      <div className="options">
        {q.options.map((opt) => {
          let cls = "option";
          if (picked && opt === q.part.name) cls += " correct";
          else if (picked === opt) cls += " wrong";
          return (
            <button key={opt} className={cls} disabled={!!picked} onClick={() => pick(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="feedback">
          <p>
            <b className={isCorrect ? "good" : "bad"}>{isCorrect ? "Correct." : `${q.part.name}.`}</b> {q.part.fact}
          </p>
          <button className="btn" onClick={next}>{index + 1 >= questions.length ? "See results" : "Next"}</button>
        </div>
      )}
    </section>
  );
}
