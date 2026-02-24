import React from "react";

const Home = () => {
 return (
  <div
   style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "90vh",
    background: "linear-gradient(135deg, #74ABE2, #5563DE)",
    padding: "20px",
   }}
  >
   <div
    style={{
     background: "white",
     padding: "40px",
     borderRadius: "16px",
     boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
     maxWidth: "650px",
     textAlign: "center",
    }}
   >
    {/* Top Icon */}
    <img
     src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
     alt="Learning"
     style={{ width: "120px", marginBottom: "20px" }}
    />

    {/* Main Heading */}
    <h1
     style={{
      fontSize: "28px",
      fontWeight: "700",
      marginBottom: "20px",
      color: "#333",
     }}
    >
     Welcome to LMS Lite
    </h1>

    {/* Sub Text */}
    <p style={{ fontSize: "18px", color: "#555", marginBottom: "25px" }}>
     Manage courses, track progress
    </p>

    {/* Bottom Illustration */}
    <img
     src="https://img.freepik.com/free-vector/online-learning-concept-illustration_114360-4761.jpg"
     alt="Education Illustration"
     style={{
      width: "100%",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
     }}
    />
   </div>
  </div>
 );
};

export default Home;

