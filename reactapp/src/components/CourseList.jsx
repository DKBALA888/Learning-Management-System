import React, { useEffect, useState } from "react";
import { fetchCourses, enrollInCourse } from "../api";
import { useNavigate } from "react-router-dom";

const CourseList = () => {
 const [courses, setCourses] = useState([]);
 const navigate = useNavigate();

 useEffect(() => {
  fetchCourses().then(setCourses);
 }, []);

 const handleEnroll = async (id) => {
  await enrollInCourse(id, "john_doe");
  alert("Enrolled successfully!");
 };

 return (
  <div
   style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    minHeight: "80vh",
    background: "#f8f9fa",
    padding: "40px 20px",
   }}
  >
   <div
    style={{
     background: "white",
     padding: "30px",
     borderRadius: "8px",
     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
     width: "800px",
    }}
   >
    <h2 style={{ marginBottom: "20px", fontWeight: "600", color: "#333" }}>
     All Courses
    </h2>

    {courses.length === 0 ? (
     <p style={{ color: "#6c757d" }}>No courses available.</p>
    ) : (
     courses.map((c) => (
      <div
       key={c.id}
       style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "20px",
        marginBottom: "20px",
        background: "#fff",
       }}
      >
       <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#333" }}>
        {c.title}
       </h3>
       <p style={{ color: "#555", margin: "10px 0 20px" }}>
        {c.description}
       </p>

       <div style={{ display: "flex", gap: "10px" }}>
        <button
         onClick={() => handleEnroll(c.id)}
         style={{
          background: "#28a745",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "600",
         }}
        >
         
         Enroll
        </button>
        <button
         onClick={() => navigate(`/progress/${c.id}`)}
         style={{
          background: "#6c757d",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "600",
         }}
        >
         Progress
        </button>
        <button
         onClick={() => navigate(`/quiz/${c.id}`)}
         style={{
          background: "#0d6efd",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "600",
         }}
        >
         Take Quiz
        </button>
       </div>
      </div>
     ))
    )}
   </div>
  </div>
 );
};

export default CourseList;

