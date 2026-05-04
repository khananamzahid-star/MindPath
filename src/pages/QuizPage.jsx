import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

function QuizPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const questions = [
    {
      type: "Cognitive",
      question: "When facing a challenging problem, what's your natural approach?",
      choices: [
        "I analyze all possible solutions systematically",
        "I trust my intuition and go with what feels right",
        "I discuss it with others to get different perspectives",
        "I look for practical, proven solutions that work"
      ]
    },
    {
      type: "Emotional",
      question: "How do you usually make decisions?",
      choices: [
        "I go with the facts",
        "I follow my gut feeling",
        "I ask for advice",
        "I reflect alone before deciding"
      ]
    },
    {
      type: "Social",
      question: "In a group project, what role do you prefer?",
      choices: [
        "Leader",
        "Organizer",
        "Creative contributor",
        "Supporter"
      ]
    },
    {
      type: "Behavioral",
      question: "How do you handle mistakes?",
      choices: [
        "I learn and move on",
        "I feel bad and overthink it",
        "I talk to someone about it",
        "I fix it immediately"
      ]
    },
    {
      type: "Learning",
      question: "What's your favorite way to learn?",
      choices: [
        "Reading or watching tutorials",
        "Trying it out myself",
        "Discussing with others",
        "Getting guided help"
      ]
    },
    {
      type: "Focus",
      question: "How do you stay focused?",
      choices: [
        "I use to-do lists",
        "I listen to music",
        "I take breaks",
        "I work in silence"
      ]
    },
    {
      type: "Creativity",
      question: "What inspires your creativity?",
      choices: [
        "Nature and surroundings",
        "Books and movies",
        "Other people's ideas",
        "Solitude and deep thinking"
      ]
    },
    {
      type: "Motivation",
      question: "What motivates you most?",
      choices: [
        "Achieving goals",
        "Helping others",
        "Learning new things",
        "Positive feedback"
      ]
    },
    {
      type: "Stress",
      question: "What do you do when you're stressed?",
      choices: [
        "Exercise or move around",
        "Talk to friends or family",
        "Write or draw",
        "Sleep or relax alone"
      ]
    },
    {
      type: "Values",
      question: "Which value do you connect with most?",
      choices: [
        "Honesty",
        "Kindness",
        "Curiosity",
        "Responsibility"
      ]
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);

  const handleOptionClick = (choice) => {
    setSelectedOption(choice);
  };

  const handleNext = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = selectedOption;
    setAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      window.scrollTo(0, 0);
    } else {
      navigate('/result', { state: { answers: updatedAnswers } });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
      window.scrollTo(0, 0);
    }
  };

  const current = questions[currentQuestion];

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
    <div style={{ backgroundColor: "#f0faf5", minHeight: "100vh", fontFamily: "Arial" }}>
      {/* Navbar (same as Home) */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}>
        <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }} onClick={() => navigate("/")}>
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

      {/* Content */}
      <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
        <p onClick={() => navigate('/')} style={{ color: "#555", cursor: "pointer" }}>← Back to Home</p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Personality Assessment</h2>
          <p style={{ color: "#777" }}>Question {currentQuestion + 1} of {questions.length}</p>
        </div>

        <div style={{
          height: "5px",
          backgroundColor: "#ddd",
          borderRadius: "5px",
          overflow: "hidden",
          margin: "10px 0 20px"
        }}>
          <div style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            backgroundColor: "#3cb371",
            height: "100%"
          }}></div>
        </div>

        <div style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
        }}>
          <div style={{
            backgroundColor: "#e4fbe8",
            color: "#2d8f50",
            display: "inline-block",
            padding: "5px 10px",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "14px"
          }}>
            {current.type}
          </div>

          <h3 style={{ margin: "20px 0" }}>{current.question}</h3>

          {current.choices.map((choice, index) => (
            <div
              key={index}
              onClick={() => handleOptionClick(choice)}
              style={{
                border: selectedOption === choice ? "2px solid #3cb371" : "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
                cursor: "pointer",
                backgroundColor: selectedOption === choice ? "#e9fff1" : "#fff",
                transition: "0.2s"
              }}
            >
              <span style={{ fontSize: "16px" }}>{choice}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "30px" }}>
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            style={{
              padding: "10px 25px",
              borderRadius: "20px",
              backgroundColor: "#ccc",
              border: "none",
              color: "white",
              cursor: currentQuestion === 0 ? "not-allowed" : "pointer"
            }}
          >
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            style={{
              padding: "10px 25px",
              borderRadius: "20px",
              backgroundColor: selectedOption ? "#3cb371" : "#a5d6b7",
              border: "none",
              color: "white",
              cursor: selectedOption ? "pointer" : "not-allowed"
            }}
          >
            {currentQuestion < questions.length - 1 ? "Next" : "Finish"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
