import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
 return (
  <nav
   style={{
    background: "#0d6efd",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
   }}
  >
   {/* Logo / Title */}
   <h1 style={{ color: "white", fontSize: "20px", fontWeight: "600" }}>
    LMS Lite
   </h1>

   {/* Links */}
   <div style={{ display: "flex", gap: "20px" }}>
    <Link
     to="/"
     style={{
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
     }}
    >
     Home
    </Link>
    <Link
     to="/courses"
     style={{
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
     }}
    >
     Courses
    </Link>
    <Link
     to="/add"
     style={{
      color: "white",
      textDecoration: "none",
      fontWeight: "500",
     }}
    >
     Add Course
    </Link>
   </div>
  </nav>
 );
};

export default Navbar;

