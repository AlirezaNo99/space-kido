
"use client";

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  return (
    <main className="welcome-page">

      <div className="welcome-stars stars-left">✦</div>
      <div className="welcome-stars stars-right">✧</div>

      <section className="welcome-panel">

        {/* Game title */}
        <header className="welcome-header">
          <div className="welcome-kicker">A LITTLE SPACE ADVENTURE</div>

          <h1>
            SPACE
            <span>KIDO!</span>
          </h1>

          <p>Ready to explore the unknown?</p>
        </header>

        {/* Character illustration */}
        <div className="welcome-hero">
          <div className="hero-planet planet-left"></div>

          <img
            src="/img/character.png"
            alt="Space KIDO"
            className="welcome-character"
          />

          <div className="hero-planet planet-right"></div>
          <span className="hero-spark spark-one">✦</span>
          <span className="hero-spark spark-two">✧</span>
        </div>

        {/* Instructions */}
        <div className="instructions-heading">
          <span>YOUR MISSION</span>
          <div className="heading-line"></div>
        </div>

        <div className="mission-list">

          {/* Collect */}
          <div className="mission-item">
            <div className="mission-image">
              <img
                src="/img/pod.png"
                alt="Cosmic ice sphere"
              />
            </div>

            <div className="mission-text">
              <h3>COLLECT ICE SPHERES</h3>
              <p>Grab the cosmic spheres to earn points!</p>
            </div>
          </div>

          {/* Avoid */}
          <div className="mission-item">
            <div className="mission-image">
              <img
                src="/img/trap-2.png"
                alt="Alien slime hazard"
              />
            </div>

            <div className="mission-text">
              <h3>WATCH OUT!</h3>
              <p>Avoid dangerous alien hazards along the way.</p>
            </div>
          </div>



        </div>

        {/* Start game */}
        <button
          className="start-adventure-button"
          onClick={() => router.push("/pages/game")}
        >
          <span className="start-play-icon">▶</span>
          START ADVENTURE!
        </button>

        <div className="welcome-footer">
          <span>✦</span>
          YOUR NEXT ADVENTURE STARTS HERE
          <span>✦</span>
        </div>

      </section>
    </main>
  );
}
