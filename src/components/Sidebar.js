
import React from 'react';
import { Link } from "react-scroll";
import "./Sidebar.css";

function Sidebar() {
  const sections = ["Header", "Summary", "Education", "Experience", "Projects", "Skills", "Certifications", "Contact"];
  
  return (
    <nav className="sidebar">
      <ul>
        {sections.map((sec, idx) => (
          <li key={idx}>
            <Link 
              activeClass="active"
              to={sec}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
            >
              {sec}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;