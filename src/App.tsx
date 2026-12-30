import { useEffect, useState } from "react";
import { prettyDate, puzzleNumber } from "./game/daily";
import { useProgress } from "./game/progress";
import { Play } from "./screens/Play";
import { Results } from "./screens/Results";

type Screen = "home" | "play" | "results";

export default function App() {
  const { progress, streak, todayResults, saveToday } = useProgress();
  const [screen, setScreen] = useState<Screen>("home");

  const onHome = !(screen === "play" && !todayResults) && !(screen === "results" && todayResults);

  // Paint the whole page (incl. the phone's status bar / toolbar areas and
  // overscroll) blue on the home screen, white elsewhere.
  useEffect(() => {
    document.documentElement.classList.toggle("home-active", onHome);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", onHome ? "#a0e4ff" : "#ffffff");
  }, [onHome]);

  if (screen === "play" && !todayResults) {
    return (
      <Play
        onQuit={() => setScreen("home")}
        onDone={(results) => {
          saveToday(results);
          setScreen("results");
        }}
      />
    );
  }

  if (screen === "results" && todayResults) {
    return <Results results={todayResults} progress={progress} streak={streak} onHome={() => setScreen("home")} />;
  }

  return (
    <section className="home">
      <h1>Daily Driver</h1>
      <img className="hero-car" src={`${import.meta.env.BASE_URL}hero-car.png`} alt="Blue Corvette C8" />
      {todayResults ? (
        <button className="btn primary" onClick={() => setScreen("results")}>See today's results</button>
      ) : (
        <button className="btn primary" onClick={() => setScreen("play")}>Play</button>
      )}
      <div className="meta">
        <b>{prettyDate()} · No. {puzzleNumber()}</b>
        <span>Today: Name the Part</span>
        {streak > 0 && <span>🔥 {streak} day streak</span>}
      </div>
    </section>
  );
}
