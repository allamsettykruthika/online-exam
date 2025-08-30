import React, { useState, useEffect } from "react";
import db from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import './style.css';


const Exam = () => {
  const [questions, setQuestions] = useState([
    { id: 1, question: "Question 1", options: ["A", "B", "C", "D"] },
    { id: 2, question: "Question 2", options: ["A", "B", "C", "D"] },
  ]);
  const [answers, setAnswers] = useState([]);
  const [timer, setTimer] = useState(300); // Start with 300 seconds (5 minutes)
  const [examSubmitted, setExamSubmitted] = useState(false); // Track if exam is submitted
  const [score, setScore] = useState(null); // Store exam score

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(interval);
          handleSubmit(); // Auto-submit when time runs out
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(interval); // Clear interval when component unmounts
  }, []);

  const handleSubmit = async () => {
    try {
      const result = calculateResult(answers); // Calculate result based on answers
      await addDoc(collection(db, "examResults"), {
        answers,
        result,
        timestamp: new Date(),
      });
      setExamSubmitted(true); // Set exam as submitted
      setScore(result); // Set the score
      alert("Exam submitted successfully!");
    } catch (error) {
      console.error("Error submitting exam: ", error);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prevAnswers) => [
      ...prevAnswers,
      { questionId, answer },
    ]);
  };

  const calculateResult = (answers) => {
    const correctAnswers = ["B", "C"]; // Example correct answers
    let score = 0;
    answers.forEach((ans, index) => {
      if (ans.answer === correctAnswers[index]) {
        score++;
      }
    });
    return score;
  };

 return (
  <div className="container">
    <h1>Online Exam</h1>
    <h2>Time Remaining: {timer} seconds</h2>
    {examSubmitted ? (
      <div>
        <h3>Exam Submitted</h3>
        <p>Your score is: {score}</p>
      </div>
    ) : (
      <div>
        {questions.map((question) => (
          <div key={question.id} className="question">
            <h3>{question.question}</h3>
            {question.options.map((option) => (
              <label key={option}>
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  onChange={() => handleAnswerChange(question.id, option)}
                />
                {option}
              </label>
            ))}
          </div>
        ))}
        <button onClick={handleSubmit}>Submit Exam</button>
      </div>
    )}
  </div>
);

};

export default Exam;
