import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";  // Correct import
import Exam from "./Exam";
import './style.css';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Exam />} />  {/* Correct usage of 'element' */}
      </Routes>
    </Router>
  );
};

export default App;
