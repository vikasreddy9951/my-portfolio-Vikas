
import React from "react";

export default function Skills() {
  const skills = ["Java", "Spring Boot", "React", "Docker", "Kubernetes", "AI/ML", "SQL", "Git"];
  return (
    <section>
      <h2>Technical Skills</h2>
      <ul>
        {skills.map((skill, i) => <li key={i}>{skill}</li>)}
      </ul>
    </section>
  );
}
