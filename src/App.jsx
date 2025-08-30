import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Archive from "./Pages/Archive";
import Trash from "./Pages/Trash";
import "./App.css";
function App() {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <h1>Notes App</h1>
          <div className="links">
            <Link to="/">Home</Link>
            <Link to="/archive">Archive</Link>
            <Link to="/trash">Trash</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home notes={notes} setNotes={setNotes} />} />
          <Route path="/archive" element={<Archive notes={notes} setNotes={setNotes} />} />
          <Route path="/trash" element={<Trash notes={notes} setNotes={setNotes} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
