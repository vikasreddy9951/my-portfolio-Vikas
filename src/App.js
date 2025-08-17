
import React from "react";
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Summary from './components/Summary';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

import "./App.css";

function App() {
  return (
    <div className="App">
      <Sidebar />
      <div id="Header"><Header /></div>
      <div id="Summary"><Summary /></div>
      <div id="Education"><Education /></div>
      <div id="Experience"><Experience /></div>
      <div id="Projects"><Projects /></div>
      <div id="Skills"><Skills /></div>
      <div id="Certifications"><Certifications /></div>
      <div id="Contact"><Contact /></div>
      <footer style={{ textAlign: "center", padding: "1rem", background: "#222", color: "#fff" }}>
        © 2025 Your Name
      </footer>
    </div>
  );
}

export default App;
