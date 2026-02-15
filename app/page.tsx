"use client";

import { useState } from "react";

type Personality = "bold" | "cozy" | "sweet" | "indulgent";
type Phase = "welcome" | "questions" | "results";

const personalities = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "🏔️",
    color: "#8B3A3A",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    emoji: "📖",
    color: "#8B6F47",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    emoji: "🧁",
    color: "#C4A882",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    emoji: "🍫",
    color: "#D4A955",
  },
};

const questions = [
  {
    question: "Your ideal Saturday morning looks like...",
    answers: [
      { text: "Hiking at sunrise, coffee in a thermos", emoji: "🏔️", type: "bold" as Personality },
      { text: "Cozy blanket, good book, slow coffee", emoji: "📖", type: "cozy" as Personality },
      { text: "Farmers market with a sweet pastry and latte", emoji: "🎶", type: "sweet" as Personality },
      { text: "Sleeping in, then treating yourself to something decadent", emoji: "🍫", type: "indulgent" as Personality },
    ],
  },
  {
    question: "Pick a movie genre:",
    answers: [
      { text: "Action/thriller - keep me on the edge", emoji: "🎬", type: "bold" as Personality },
      { text: "Feel-good classic - comfort every time", emoji: "🎥", type: "cozy" as Personality },
      { text: "Romantic comedy - light and sweet", emoji: "💕", type: "sweet" as Personality },
      { text: "Fantasy epic - give me the full experience", emoji: "🍿", type: "indulgent" as Personality },
    ],
  },
  {
    question: "You're at a restaurant. How do you order?",
    answers: [
      { text: "The spiciest thing on the menu", emoji: "🌶️", type: "bold" as Personality },
      { text: "My go-to favorite, every time", emoji: "🍝", type: "cozy" as Personality },
      { text: "Straight to the dessert menu", emoji: "🧁", type: "sweet" as Personality },
      { text: "Chef's special with all the extras", emoji: "👨‍🍳", type: "indulgent" as Personality },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Super strength - go big or go home", emoji: "⚡", type: "bold" as Personality },
      { text: "Time freeze - savor every moment", emoji: "🛡️", type: "cozy" as Personality },
      { text: "Charm - everyone loves you instantly", emoji: "✨", type: "sweet" as Personality },
      { text: "Shape-shifting - why be one thing?", emoji: "🎭", type: "indulgent" as Personality },
    ],
  },
  {
    question: "Your travel style is...",
    answers: [
      { text: "Backpacking somewhere wild and unplanned", emoji: "🧗", type: "bold" as Personality },
      { text: "A cozy cabin with nowhere to be", emoji: "🏡", type: "cozy" as Personality },
      { text: "Beach resort with fruity drinks", emoji: "🏖️", type: "sweet" as Personality },
      { text: "Five-star hotel, full spa, room service", emoji: "🏰", type: "indulgent" as Personality },
    ],
  },
  {
    question: "Pick a color that speaks to you:",
    answers: [
      { text: "Deep red - bold and intense", emoji: "🔴", type: "bold" as Personality },
      { text: "Warm brown - grounded and familiar", emoji: "🟤", type: "cozy" as Personality },
      { text: "Soft pink - sweet and cheerful", emoji: "🩷", type: "sweet" as Personality },
      { text: "Rich gold - luxurious and warm", emoji: "🟡", type: "indulgent" as Personality },
    ],
  },
];

export default function Home() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [tallies, setTallies] = useState<Record<Personality, number>>({
    bold: 0,
    cozy: 0,
    sweet: 0,
    indulgent: 0,
  });

  const handleAnswer = (type: Personality) => {
    const newTallies = { ...tallies, [type]: tallies[type] + 1 };
    setTallies(newTallies);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setPhase("results");
    }
  };

  const resetQuiz = () => {
    setPhase("welcome");
    setCurrentQuestion(0);
    setTallies({ bold: 0, cozy: 0, sweet: 0, indulgent: 0 });
  };

  const getResults = () => {
    const total = Object.values(tallies).reduce((sum, val) => sum + val, 0);
    const results = (Object.keys(personalities) as Personality[]).map((key) => ({
      key,
      ...personalities[key],
      percentage: total > 0 ? Math.round((tallies[key] / total) * 100) : 0,
    }));
    results.sort((a, b) => b.percentage - a.percentage);
    return results;
  };

  // Welcome Screen
  if (phase === "welcome") {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FDF6EC 0%, #EDE0D0 100%)",
        padding: "1.5rem",
      }}>
        <div style={{
          maxWidth: "32rem",
          width: "100%",
          textAlign: "center",
          padding: "3rem 2rem",
          background: "white",
          borderRadius: "1.5rem",
          boxShadow: "0 4px 24px rgba(92, 61, 46, 0.1)",
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>☕</div>
          <h1 style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "2rem",
            fontWeight: 700,
            color: "#5C3D2E",
            marginBottom: "0.75rem",
            lineHeight: 1.3,
          }}>
            Discover Your Coffee Personality
          </h1>
          <p style={{
            color: "#6B5744",
            fontSize: "1.1rem",
            marginBottom: "2rem",
            lineHeight: 1.6,
          }}>
            Answer 6 fun questions and we&apos;ll match you with your perfect Basecamp brew.
          </p>
          <button
            onClick={() => setPhase("questions")}
            style={{
              background: "#5C3D2E",
              color: "#FDF6EC",
              border: "none",
              borderRadius: "2rem",
              padding: "0.875rem 2.5rem",
              fontSize: "1.1rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#8B6F47")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#5C3D2E")}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Questions
  if (phase === "questions") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FDF6EC 0%, #EDE0D0 100%)",
        padding: "1.5rem",
      }}>
        <div style={{
          maxWidth: "36rem",
          width: "100%",
          padding: "2.5rem 2rem",
          background: "white",
          borderRadius: "1.5rem",
          boxShadow: "0 4px 24px rgba(92, 61, 46, 0.1)",
        }}>
          {/* Progress bar */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.5rem",
              fontSize: "0.85rem",
              color: "#9B8B7A",
            }}>
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>☕</span>
            </div>
            <div style={{
              height: "6px",
              background: "#EDE0D0",
              borderRadius: "3px",
              overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #C4A882, #D4A955)",
                borderRadius: "3px",
                transition: "width 0.3s ease",
              }} />
            </div>
          </div>

          {/* Question */}
          <h2 style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.4rem",
            fontWeight: 600,
            color: "#5C3D2E",
            marginBottom: "1.5rem",
            lineHeight: 1.4,
          }}>
            {q.question}
          </h2>

          {/* Answer options */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.type)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "1rem 1.25rem",
                  background: "#FAF3E8",
                  border: "2px solid transparent",
                  borderRadius: "1rem",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: "1rem",
                  color: "#3B2A1F",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#C4A882";
                  e.currentTarget.style.background = "#EDE0D0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.background = "#FAF3E8";
                }}
              >
                <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{answer.emoji}</span>
                <span>{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results
  const results = getResults();
  const topResult = results[0];

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #FDF6EC 0%, #EDE0D0 100%)",
      padding: "1.5rem",
    }}>
      <div style={{
        maxWidth: "36rem",
        width: "100%",
        padding: "2.5rem 2rem",
        background: "white",
        borderRadius: "1.5rem",
        boxShadow: "0 4px 24px rgba(92, 61, 46, 0.1)",
      }}>
        {/* Top result */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>{topResult.emoji}</div>
          <h2 style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "#5C3D2E",
            marginBottom: "0.25rem",
          }}>
            You&apos;re a {topResult.name}!
          </h2>
          <p style={{
            color: "#6B5744",
            fontSize: "1.1rem",
            fontStyle: "italic",
            marginBottom: "0.75rem",
          }}>
            &ldquo;{topResult.tagline}&rdquo;
          </p>
          <div style={{
            display: "inline-block",
            background: "#FAF3E8",
            borderRadius: "2rem",
            padding: "0.5rem 1.25rem",
            color: "#5C3D2E",
            fontWeight: 600,
          }}>
            ☕ Your brew: {topResult.coffee}
          </div>
        </div>

        {/* Divider */}
        <hr style={{ border: "none", borderTop: "1px solid #EDE0D0", margin: "1.5rem 0" }} />

        {/* All results */}
        <h3 style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "1.1rem",
          fontWeight: 600,
          color: "#5C3D2E",
          marginBottom: "1rem",
        }}>
          Your Full Breakdown
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {results.map((result) => (
            <div key={result.key}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.35rem",
              }}>
                <span style={{ fontSize: "0.95rem", color: "#3B2A1F" }}>
                  {result.emoji} {result.name}
                </span>
                <span style={{ fontSize: "0.85rem", color: "#9B8B7A" }}>
                  {result.percentage}%
                </span>
              </div>
              <div style={{
                height: "8px",
                background: "#EDE0D0",
                borderRadius: "4px",
                overflow: "hidden",
              }}>
                <div style={{
                  height: "100%",
                  width: `${result.percentage}%`,
                  background: result.color,
                  borderRadius: "4px",
                  transition: "width 0.5s ease",
                }} />
              </div>
              <div style={{
                fontSize: "0.8rem",
                color: "#9B8B7A",
                marginTop: "0.2rem",
              }}>
                Pairs with: {result.coffee}
              </div>
            </div>
          ))}
        </div>

        {/* Retake button */}
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <button
            onClick={resetQuiz}
            style={{
              background: "#5C3D2E",
              color: "#FDF6EC",
              border: "none",
              borderRadius: "2rem",
              padding: "0.875rem 2.5rem",
              fontSize: "1.05rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#8B6F47")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#5C3D2E")}
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
