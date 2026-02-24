import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import CourseList from "./components/CourseList";
import CourseForm from "./components/CourseForm";
import ProgressTracker from "./components/ProgressTracker";
import QuizPage from "./components/QuizPage";
import Footer from "./components/Footer";
import "./App.css";

function App() {
 return (
  <Router>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<CourseList />} />
    <Route path="/add" element={<CourseForm />} />
    <Route path="/progress/:id" element={<ProgressTracker />} />
    <Route path="/quiz/:id" element={<QuizPage />} />
   </Routes>
   <Footer />
  </Router>
 );
}

export default App;

