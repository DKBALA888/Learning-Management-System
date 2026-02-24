import React, { useState } from "react";
import { addCourse } from "../api";

const CourseForm = () => {
 const [title, setTitle] = useState("");
 const [desc, setDesc] = useState("");
 const [quiz, setQuiz] = useState("");

 const handleSubmit = async (e) => {
  e.preventDefault();
  await addCourse({ title, description: desc, quizQuestions: [quiz] });
  alert("Course added!");
  setTitle("");
  setDesc("");
  setQuiz("");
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
     width: "500px",
    }}
   >
    <h2 style={{ marginBottom: "20px", fontWeight: "600", color: "#333" }}>
     Add Course
    </h2>
    <form onSubmit={handleSubmit}>
     <div style={{ marginBottom: "15px" }}>
      <input
       type="text"
       placeholder="Title"
       value={title}
       onChange={(e) => setTitle(e.target.value)}
       required
       style={{
        width: "100%",
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
       }}
      />
     </div>
     <div style={{ marginBottom: "15px" }}>
      <textarea
       placeholder="Description"
       value={desc}
       onChange={(e) => setDesc(e.target.value)}
       required
       rows={3}
       style={{
        width: "100%",
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
        resize: "vertical",
       }}
      />
     </div>
     <div style={{ marginBottom: "20px" }}>
      <textarea
       placeholder="Quiz questions (question*answer)"
       value={quiz}
       onChange={(e) => setQuiz(e.target.value)}
       required
       rows={4}
       style={{
        width: "100%",
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
        resize: "vertical",
        fontFamily: "monospace",
       }}
      />
     </div>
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
      Add
     </button>
    </form>
   </div>
  </div>
 );
};

export default CourseForm;

