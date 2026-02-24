import React, { useEffect, useState } from "react";
import { getQuiz, submitQuiz } from "../api";
import { useParams } from "react-router-dom";

const QuizPage = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    getQuiz(id).then((qs) => {
      
      setQuestions(qs);
      setAnswers(new Array(qs.length).fill(""));
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let score = 0;

    questions.forEach((q, i) => {
      const [que, ans] = q.split("*"); 
      if (answers[i].trim().toLowerCase() === ans.toLowerCase()) score++;
    });

    await submitQuiz(id, "john_doe", score);
    alert(`You scored ${score}/${questions.length}`);
  };

 
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        background: "#f8f9fa",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          width: "600px",
        }}
      >
        <h2 style={{ marginBottom: "20px", fontWeight: "600", color: "#333" }}>
          Quiz
        </h2>

        {questions.length === 0 ? (
          <p style={{ color: "#666" }}>No quiz available for this course.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            {questions.map((q, i) => {
              const [que] = q.split("*"); 
              return (
                <div key={i} style={{ marginBottom: "20px" }}>
                  <p
                    style={{
                      fontWeight: "500",
                      marginBottom: "10px",
                      color: "#444",
                    }}
                  >
                    {que}
                  </p>
                  <input
                    type="text"
                    placeholder="Your answer"
                    value={answers[i]}
                    onChange={(e) => {
                      const newAns = [...answers];
                      newAns[i] = e.target.value;
                      setAnswers(newAns);
                    }}
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                    }}
                  />
                </div>
              );
            })}

            <button
              type="submit"
              style={{
                background: "#0d6efd",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Submit Quiz
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
