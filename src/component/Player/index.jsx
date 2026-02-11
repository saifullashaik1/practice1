import { useEffect, useState } from "react";
import McqData from "../Mcqdata";
import "./index.css";

const Player = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const currentQuestion = McqData[currentIndex];

 
  useEffect(() => {
    if (currentIndex >= McqData.length) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          nextQuestion();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, );

  
  useEffect(() => {
    setSelected(null);
  }, [currentIndex]);

  const nextQuestion = () => {
    setCurrentIndex((i) => i + 1);
    setTimeLeft(30);
  };

  const handleAnswer = (key) => {
    if (selected !== null) return;

    setSelected(key);

    if (key === currentQuestion.correctAnswer) {
      setScore((s) => s + 1);
    }

    // auto move after 1 second
    setTimeout(nextQuestion, 1000);
  };

  const buttonColor = (key) => {
    if (selected === null) return "";

    if (key === currentQuestion.correctAnswer) return "green";
    if (key === selected) return "red";

    return "";
  };

  
  if (currentIndex >= McqData.length) {
    return <h2>Quiz Completed Score: {score}</h2>;
  }

  return (
    <div className="body">
      <div className="card">
        <h2>Time Left: {timeLeft}s</h2>

        <h3>
          {currentQuestion.id}. {currentQuestion.question}
        </h3>

        <div className="buttons">
          {Object.entries(currentQuestion.options).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleAnswer(key)}
              style={{
                backgroundColor: buttonColor(key),
                color: "white",
              }}
            >
              {key}. {value}
            </button>
          ))}
        </div>

        <p>Score: {score}</p>
      </div>
    </div>
  );
};

export default Player;
