import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = location.state?.answers || [];

  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4fdfc",
      minHeight: "100vh",
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 50px",
      backgroundColor: "white",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    logoWrapper: {
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
    },
    logoImage: {
      width: "30px",
      marginRight: "10px",
    },
    logoText: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#1d9b61",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
    },
    navLink: {
      textDecoration: "none",
      color: "#333",
      fontSize: "16px",
      fontWeight: "500",
      padding: "6px 14px",
      borderRadius: "8px",
    },
    activeLink: {
      border: "1px solid #1d9b61",
      color: "#1d9b61",
    },
    resultBox: {
      margin: "60px auto",
      maxWidth: "700px",
      background: "#fff",
      padding: "40px",
      borderRadius: "20px",
      textAlign: "center",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    },
    title: {
      fontSize: "28px",
      fontWeight: "600",
      marginBottom: "20px",
      color: "#1d9b61", // ✅ Changed to green
    },
    summary: {
      fontSize: "16px",
      color: "#444",
      marginBottom: "20px",
      lineHeight: "1.6",
    },
    careerBox: {
      fontSize: "16px",
      color: "black", // ✅ Careers will now be black
      fontWeight: "500",
      marginBottom: "30px",
    },
    scoreBox: {
      fontSize: "20px",
      color: "#1d9b61", // ✅ Same green
      fontWeight: "bold",
      margin: "20px 0",
    },
    restartButton: {
      padding: "12px 30px",
      backgroundColor: "#1d9b61",
      color: "white",
      border: "none",
      borderRadius: "30px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  const navItem = (label, to) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        style={{
          ...styles.navLink,
          ...(isActive ? styles.activeLink : {}),
        }}
      >
        {label}
      </Link>
    );
  };

  // 🔍 Analyze Answers
  const analyzeAnswers = (answers) => {
    let traits = { logic: 0, empathy: 0, creativity: 0, leadership: 0 };
    let extrovertCount = 0;
    let introvertCount = 0;

    answers.forEach((answer) => {
      const a = answer.toLowerCase();

      if (a.includes("analyze") || a.includes("facts") || a.includes("lists") || a.includes("fix") || a.includes("goals")) {
        traits.logic++; introvertCount++;
      }
      if (a.includes("talk") || a.includes("team") || a.includes("advice") || a.includes("helping")) {
        traits.empathy++; extrovertCount++;
      }
      if (a.includes("intuition") || a.includes("creative") || a.includes("draw") || a.includes("movies") || a.includes("curiosity")) {
        traits.creativity++; introvertCount++;
      }
      if (a.includes("leader") || a.includes("responsibility") || a.includes("organizer")) {
        traits.leadership++; extrovertCount++;
      }
    });

    const topTrait = Object.entries(traits).sort((a, b) => b[1] - a[1])[0][0];
    const personalityType = extrovertCount > introvertCount ? "Extrovert 🌟" : "Introvert 🌙";

    let result = { type: "", description: "", careers: [], personalityType };

    switch (topTrait) {
      case "logic":
        result.type = "🧠 Analytical Thinker";
        result.description = "You love solving problems with logic and facts!";
        result.careers = personalityType.includes("Introvert")
          ? ["👨‍💻 Data Scientist", "🔬 Researcher", "💻 Software Developer"]
          : ["📊 Business Analyst", "⚙️ Engineer", "📂 Project Manager"];
        break;

      case "empathy":
        result.type = "💞 Empathetic Collaborator";
        result.description = "You care deeply about people and teamwork!";
        result.careers = personalityType.includes("Extrovert")
          ? ["🧑‍🏫 Teacher", "👥 HR Manager", "🗣️ Marketing", "🩺 Counselor"]
          : ["✍️ Writer", "🧠 Psychologist", "💡 Advisor"];
        break;

      case "creativity":
        result.type = "🎨 Creative Explorer";
        result.description = "You shine with imagination and unique ideas!";
        result.careers = personalityType.includes("Introvert")
          ? ["🎮 Game Developer", "🎨 Artist", "📝 Writer", "🎭 Designer"]
          : ["🎤 Actor", "🎬 Creative Director", "🚀 Entrepreneur"];
        break;

      case "leadership":
        result.type = "👑 Natural Leader";
        result.description = "You inspire and guide others with confidence!";
        result.careers = personalityType.includes("Extrovert")
          ? ["📈 Manager", "🎤 Public Speaker", "🏛️ Politician", "🚀 Entrepreneur"]
          : ["🧑‍💼 Strategist", "👨‍👩‍👦 Team Lead", "📊 Consultant"];
        break;

      default:
        result.type = "🌈 Balanced Personality";
        result.description = "You adapt well to many different situations!";
        result.careers = ["🤝 Advisor", "🧑‍🏫 Trainer", "🔄 Generalist Roles"];
    }

    return result;
  };

  const result = analyzeAnswers(answers);

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.logoWrapper} onClick={() => navigate("/")}>
          <img
            src="https://img.icons8.com/ios/50/brain.png"
            alt="MindPath Logo"
            style={styles.logoImage}
          />
          <div style={styles.logoText}>MindPath</div>
        </div>
        <div style={styles.navLinks}>
          {navItem("Home", "/")}
          {navItem("Quiz", "/quiz")}
          {navItem("Results", "/result")}
          {navItem("Game", "/game")}
        </div>
      </div>

      {/* Main Result Content */}
      <div style={styles.resultBox}>
        <div style={styles.title}>✨ Your Assessment Result ✨</div>
        <p style={styles.summary}>
          <strong>Personality Type:</strong> {result.type} <br />
          <strong>Trait:</strong> {result.personalityType}
          <br /><br />
          {result.description}
        </p>

        <div style={styles.careerBox}>
          <strong>🎯 Suggested Careers:</strong>
          <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
            {result.careers.map((career, i) => (
              <li key={i} style={{ margin: "8px 0" }}>{career}</li>
            ))}
          </ul>
        </div>

        <div style={styles.scoreBox}>
          ✅ You answered {answers.length} questions
        </div>
        <button style={styles.restartButton} onClick={() => navigate("/quiz")}>
          🔄 Retake Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
