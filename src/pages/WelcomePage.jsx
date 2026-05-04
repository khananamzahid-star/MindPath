import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";

function WelcomePage() {
  const goToQuiz = useNavigate();
  const location = useLocation();

  const navLinkStyle = (path) => ({
    textDecoration: "none",
    color: location.pathname === path ? "#1d9b61" : "#333",
    fontSize: "16px",
    fontWeight: "500",
    padding: "6px 14px",
    borderRadius: "8px",
    border: location.pathname === path ? "1px solid #1d9b61" : "none"
  });

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(to bottom right, #e6f4f1, #ffffff)",
      minHeight: "100vh",
      margin: 0,
      padding: 0
    }}>
      {/* Top navbar */}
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
          <Link to="/game" style={navLinkStyle("/game")}>Game</Link> {/* Changed here */}
        </div>
      </div>

      {/* Main content */}
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <img src="https://img.icons8.com/ios/100/brain.png" alt="Brain Icon" style={{ width: "50px", marginBottom: "20px" }} />
        <h1 style={{ fontSize: "40px", marginBottom: "0" }}>Discover Your</h1>
        <h1 style={{ fontSize: "40px", color: "#1d9b61", marginTop: "5px" }}>True Path</h1>
        <p style={{ fontSize: "16px", color: "#555", maxWidth: "600px", margin: "20px auto" }}>
          MindPath combines psychology and technology to help you understand yourself better and make informed career decisions.
          Through gentle, conversational assessments, discover your personality traits, strengths, and ideal career paths.
        </p>
        <button
          onClick={() => goToQuiz("/quiz")}
          style={{
            padding: "12px 30px",
            backgroundColor: "#1d9b61",
            color: "white",
            border: "none",
            borderRadius: "30px",
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            marginTop: "20px"
          }}
        >
          Begin Your Journey →
        </button>
      </div>

      {/* Cards section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        padding: "30px 50px"
      }}>
        {cards.map((card, index) => (
          <div key={index} style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            textAlign: "center"
          }}>
            <img src={card.icon} alt="icon" style={{ width: "30px", marginBottom: "15px" }} />
            <h3 style={{ marginBottom: "10px", color: "#222" }}>{card.title}</h3>
            <p style={{ color: "#666", fontSize: "14px" }}>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const cards = [
  {
    icon: "https://img.icons8.com/ios/50/brain.png",
    title: "Psychology-Based",
    description: "Scientifically-backed assessments based on personality psychology and emotional intelligence."
  },
  {
    icon: "https://img.icons8.com/ios/50/combo-chart--v1.png",
    title: "Personalized Insights",
    description: "Get detailed personality profiles and career recommendations tailored specifically to you."
  },
  {
    icon: "https://img.icons8.com/ios/50/heart-with-pulse--v1.png",
    title: "Gentle Approach",
    description: "Thoughtful, conversational questions designed to feel comfortable and non-judgmental."
  },
  {
    icon: "https://img.icons8.com/ios/50/leaf.png",
    title: "Mindful Growth",
    description: "Track your personal development journey with reflective journaling and growth insights."
  }
];

export default WelcomePage;
