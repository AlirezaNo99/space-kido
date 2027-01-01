
"use client";

import { useScoreStore } from "../../store/scoreStore";
import { useRouter } from "next/navigation";

export default function GameOver() {
  const score = useScoreStore((state) => state.score);
  const time = useScoreStore((state) => state.time);
  const reason = useScoreStore((state) => state.reason);
  const router = useRouter();

  const isWin = reason === "win";

  const results = {
    timeout: {
      title: "TIME'S UP!",
      message: "Oops! You ran out of time. Ready for another adventure?",
      icon: "⏳",
    },
    trap: {
      title: "OH NO!",
      message: "You hit an alien hazard! Watch your step next time.",
      icon: "💥",
    },
    fell: {
      title: "LOST IN SPACE!",
      message: "You fell into the unknown. Give it another try!",
      icon: "🚀",
    },
    win: {
      title: "MISSION COMPLETE!",
      message: "Amazing work, space explorer! You made it!",
      icon: "⭐",
    },
  };

  const result = results[reason] || {
    title: "GAME OVER",
    message: "Your adventure has come to an end.",
    icon: "🌟",
  };

  return (
    <main className="gameover-page">

      {/* Background decorations */}
      <div className="space-decoration star star-one">✦</div>
      <div className="space-decoration star star-two">✦</div>
      <div className="space-decoration planet">◉</div>

      {/* Main handmade panel */}
      <section className="result-panel">

        {/* Header */}
        <div className="result-header">
          <h1>{result.title}</h1>
          <span className="header-star">✦</span>
        </div>

        {/* Character and result message */}
        <div className="result-content">

          <div className="character-area">
            <div className="character-ground">
              <div className="character-placeholder">
                {result.icon}
              </div>
            </div>
            <span className="little-star star-a">✦</span>
            <span className="little-star star-b">✧</span>
          </div>

          <div className="result-message">
            <span className="message-decoration">✦</span>
            <p>{result.message}</p>
          </div>

        </div>

        {/* Score plaque */}
        <div className="score-plaque">
          <div className="score-label">YOUR SCORE</div>

          <div className="score-number">
            {(Number(score) || 0).toLocaleString("en-US")}
          </div>

          <div className="score-unit">SPACE POINTS</div>
        </div>

        {/* Time information */}
        {isWin && (
          <div className="time-result">
            <span>⏱</span>
            Time remaining: <strong>{time} seconds</strong>
          </div>
        )}

        {/* Main action */}
        <button
          className="play-again-button"
          onClick={() => router.push("/pages/game")}
        >
          <span className="play-icon">▶</span>
          PLAY AGAIN!
        </button>

        <p className="footer-message">
          Every astronaut deserves another chance!
        </p>

      </section>
    </main>
  );
}
