import React, { useEffect, useState } from "react";
import { fetchCourses, updateProgress } from "../api";
import { useParams } from "react-router-dom";

const ProgressTracker = () => {
 const { id } = useParams();
 const [progress, setProgress] = useState("");

 useEffect(() => {
  fetchCourses().then((courses) => {
   const course = courses.find((c) => c.id.toString() === id);
   if (course && course.progress.john_doe) {
    setProgress(course.progress.john_doe);
   }
  });
 }, [id]);

 const handleUpdate = async () => {
  await updateProgress(id, "john_doe", progress);
  alert("Progress updated");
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
     Progress Tracker
    </h2>

    <div style={{ marginBottom: "20px" }}>
     <input
      type="number"
      value={progress}
      onChange={(e) => setProgress(e.target.value)}
      placeholder="Enter progress (%)"
      style={{
       width: "100%",
       padding: "10px",
       borderRadius: "5px",
       border: "1px solid #ccc",
      }}
     />
    </div>

    <button
     onClick={handleUpdate}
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
     Update Progress
    </button>
   </div>
  </div>
 );
};

export default ProgressTracker;

