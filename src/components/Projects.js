
import React from "react";

export default function Projects() {
  const projects = [
    { name: "College Project 1", desc: "Description of the project", link: "#" },
    { name: "College Project 2", desc: "Description of the project", link: "#" }
  ];

  return (
    <section>
      <h2>College Projects</h2>
      {projects.map((p, i) => (
        <div key={i}>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <a href={p.link} target="_blank" rel="noreferrer">GitHub / Demo</a>
        </div>
      ))}
    </section>
  );
}
