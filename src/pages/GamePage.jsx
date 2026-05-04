import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function GamePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const navLinkStyle = (path) => ({
    textDecoration: "none",
    color: location.pathname === path ? "#1d9b61" : "#333",
    fontSize: "16px",
    fontWeight: "500",
    padding: "6px 14px",
    borderRadius: "8px",
    border: location.pathname === path ? "1px solid #1d9b61" : "none"
  });

  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [score, setScore] = useState(0);

  // Unscramble Game
  const words = ["apple", "banana", "orange", "grape", "peach"];
  const [originalWord] = useState(words[Math.floor(Math.random() * words.length)]);
  const scrambled = originalWord.split("").sort(() => Math.random() - 0.5).join("");
  const [unscrambleGuess, setUnscrambleGuess] = useState("");

  // Memory Match Game
  const cardsList = ["🍎", "🍌", "🍒", "🍇", "🍉", "🍓"];
  const [cards] = useState([...cardsList, ...cardsList].sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  // Guess Number Game
  const targetNum = 7;
  const [guess, setGuess] = useState("");

  // Math Quiz
  const [num1] = useState(5);
  const [num2] = useState(3);
  const [mathAnswer, setMathAnswer] = useState("");

  // Pair Game
  const [pairGuess, setPairGuess] = useState("");

  useEffect(() => {
    let timer;
    if (timerRunning) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [timerRunning]);

  const startGame = () => {
    setStarted(true);
    setTimerRunning(true);
    setTime(0);
    setScore(0);
  };

  const finishGame = () => {
    setTimerRunning(false);
    // Redirect to Result page with game results
    navigate("/result", {
      state: {
        type: "game",
        score,
        time
      }
    });
  };

  // Auto-check for all games
  useEffect(() => {
    if (unscrambleGuess.toLowerCase() === originalWord) setScore((s) => s + 1);
  }, [unscrambleGuess, originalWord]);

  useEffect(() => {
    if (+guess === targetNum) setScore((s) => s + 1);
  }, [guess, targetNum]);

  useEffect(() => {
    if (+mathAnswer === num1 + num2) setScore((s) => s + 1);
  }, [mathAnswer, num1, num2]);

  useEffect(() => {
    if (pairGuess.toLowerCase() === "fruit") setScore((s) => s + 1);
  }, [pairGuess]);

  const flipCard = (index) => {
    if (flipped.length === 2 || flipped.includes(index)) return;
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched((m) => [...m, cards[newFlipped[0]]]);
        setScore((s) => s + 1);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  };

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(to bottom right, #e6f4f1, #ffffff)",
      minHeight: "100vh"
    }}>
      {/* Navbar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src="https://img.icons8.com/ios/50/brain.png" alt="MindPath Logo" style={{ width: "30px", marginRight: "10px" }} />
          <h2 style={{ color: "#1d9b61", margin: 0 }}>MindPath</h2>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={navLinkStyle("/")}>Home</Link>
          <Link to="/quiz" style={navLinkStyle("/quiz")}>Quiz</Link>
          <Link to="/result" style={navLinkStyle("/result")}>Results</Link>
          <Link to="/game" style={navLinkStyle("/game")}>Game</Link>
        </div>
      </div>

      {/* Main */}
      <div style={{ textAlign: "center", padding: "40px" }}>
        {!started && (
          <>
            {/* Bigger Instructions Box (same as result box size) */}
            <div style={{
              backgroundColor: "#ffffff",
              padding: "40px",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              maxWidth: "700px",
              margin: "0 auto 20px"
            }}>
              <h2 style={{ marginBottom: "20px", color: "#1d9b61" }}>🎯 Game Instructions</h2>
              <ul style={{ textAlign: "left", fontSize: "16px", color: "#555", lineHeight: "1.8" }}>
                <li>There are 5 mini games in total.</li>
                <li>Complete each game to earn points.</li>
                <li>The faster you finish, the better your score!</li>
                <li>Click <b>Start Game</b> to begin the challenge.</li>
              </ul>
            </div>

            <button onClick={startGame} style={btnStyle}>
              Start Game
            </button>
          </>
        )}

        {started && (
          <>
            <h3>⏱ Time: {time}s</h3>
            <div style={{ marginTop: "20px" }}>
              
              {/* Word Unscramble */}
              <div style={cardStyle}>
                <h4>🔤 Unscramble</h4>
                <p>{scrambled}</p>
                <input 
                  value={unscrambleGuess} 
                  onChange={(e) => setUnscrambleGuess(e.target.value)} 
                  style={inputStyle} 
                />
              </div>

              {/* Memory Match */}
              <div style={cardStyle}>
                <h4>🃏 Memory Match</h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 70px)", gap: "10px", justifyContent: "center" }}>
                  {cards.map((c, i) => (
                    <div key={i} onClick={() => flipCard(i)} style={{
                      width: "70px", height: "70px", 
                      backgroundColor: flipped.includes(i) || matched.includes(c) ? "#fff" : "#d3d3d3",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      borderRadius: "8px", cursor: "pointer", fontSize: "28px",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                    }}>
                      {(flipped.includes(i) || matched.includes(c)) && c}
                    </div>
                  ))}
                </div>
              </div>

              {/* Guess Number */}
              <div style={cardStyle}>
                <h4>🔢 Guess Number (1-10)</h4>
                <input value={guess} onChange={(e) => setGuess(e.target.value)} type="number" style={inputStyle} />
              </div>

              {/* Math Quiz */}
              <div style={cardStyle}>
                <h4>➕ Math Quiz</h4>
                <p>{num1} + {num2} = ?</p>
                <input value={mathAnswer} onChange={(e) => setMathAnswer(e.target.value)} style={inputStyle} />
              </div>

              {/* Find the Pair */}
              <div style={cardStyle}>
                <h4>🪞 Find the Pair: apple - ?</h4>
                <input value={pairGuess} onChange={(e) => setPairGuess(e.target.value)} style={inputStyle} />
              </div>
            </div>

            <button onClick={finishGame} style={{ ...btnStyle, marginTop: "30px" }}>Finish</button>
          </>
        )}
      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "#fff",
  padding: "30px",
  margin: "20px auto",
  width: "90%",
  maxWidth: "500px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const inputStyle = {
  padding: "8px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginTop: "10px",
  fontSize: "16px",
  width: "80%"
};

const btnStyle = {
  marginTop: "10px",
  padding: "12px 30px",
  backgroundColor: "#1d9b61",
  color: "white",
  border: "none",
  borderRadius: "30px",
  fontSize: "16px",
  cursor: "pointer",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};
