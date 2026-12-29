
import { useState } from "react";
import {
  generateSecret,
  isValidGuess,
  checkGuess,
} from "./game";
import "./App.css";

function App() {
  const [secret, setSecret] = useState(generateSecret);
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState("Crack the secret code");
  const [won, setWon] = useState(false);

  function handleGuess(e) {
    e.preventDefault();

    if (!isValidGuess(guess)) {
      setMessage("Enter 4 unique digits!");
      return;
    }

    if (history.some((item) => item.guess === guess)) {
      setMessage("You already tried this code!");
      return;
    }

    const result = checkGuess(secret, guess);

    const newEntry = {
      guess,
      bulls: result.bulls,
      cows: result.cows,
    };

    setHistory((prev) => [newEntry, ...prev]);
    setGuess("");

    if (result.bulls === 4) {
      setWon(true);
      setMessage("You cracked the code!");
    } else {
      setMessage("Keep decoding. You're getting closer!");
    }
  }

  function newGame() {
    setSecret(generateSecret());
    setGuess("");
    setHistory([]);
    setMessage("Crack the secret code");
    setWon(false);
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span className="logo-icon">D</span>
          DECODE <span>& WIN</span>
        </div>
        <div className="status">
          
        </div>
      </header>

      <main className="game-container">
        <section className="hero">
          <div className="eyebrow">THE ULTIMATE LOGIC GAME</div>

          <h1>
            Crack the code.
            <br />
            <span>Beat the odds.</span>
          </h1>

          <p>
            Four digits. One secret. Use logic to uncover
            the hidden combination.
          </p>
        </section>

        <section className="game-card">
          <div className="card-header">
            <div>
              <span className="label">SECRET CODE</span>
              <h2>{won ? secret : "● ● ● ●"}</h2>
            </div>

            <div className="attempt-counter">
              <span className="label">ATTEMPTS</span>
              <h2>{history.length}</h2>
            </div>
          </div>

          <div className="rules">
            <div className="rule">
              <span className="bull-icon">B</span>
              <div>
                <strong>Bull</strong>
                <p>Right digit, right place</p>
              </div>
            </div>

            <div className="rule">
              <span className="cow-icon">C</span>
              <div>
                <strong>Cow</strong>
                <p>Right digit, wrong place</p>
              </div>
            </div>
          </div>

          {!won && (
            <form onSubmit={handleGuess} className="guess-form">
              <label>ENTER YOUR GUESS</label>

              <div className="input-row">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="0000"
                  value={guess}
                  onChange={(e) =>
                    setGuess(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                />

                <button type="submit">DECODE →</button>
              </div>
            </form>
          )}

          <div className={`message ${won ? "success" : ""}`}>
            {won ? "🏆 " : "✦ "}
            {message}
          </div>

          <div className="history-header">
            <h3>GUESS HISTORY</h3>
            <span>{history.length} guesses</span>
          </div>

          {history.length === 0 ? (
            <div className="empty-history">
              <div className="empty-icon">⌗</div>
              <p>No guesses yet</p>
              <span>Your decoding journey starts here.</span>
            </div>
          ) : (
            <div className="history-list">
              {history.map((item, index) => (
                <div className="history-row" key={item.guess}>
                  <span className="guess-number">
                    #{history.length - index}
                  </span>

                  <strong className="guess-code">
                    {item.guess.split("").join(" ")}
                  </strong>

                  <div className="result">
                    <span className="bull-result">
                      {item.bulls} Bulls
                    </span>
                    <span className="cow-result">
                      {item.cows} Cows
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button className="new-game" onClick={newGame}>
            ↻ NEW GAME
          </button>
        </section>

        <footer>
          MADE FOR THE CURIOUS <span>•</span> THINK. GUESS. DECODE.
        </footer>
      </main>
    </div>
  );
}

export default App;
