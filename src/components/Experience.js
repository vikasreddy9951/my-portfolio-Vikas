
import React from "react";

export default function Experience() {
  const jobs = [
    { company: "HealthEdge", role: "Software Engineer", years: "2024-Present" },
    { company: "Previous Company", role: "Java Developer", years: "2020-2024" }
  ];

  return (
    <section>
      <h2>Experience</h2>
      <ul>
        {jobs.map((job, index) => (
          <li key={index}><strong>{job.role}</strong> at {job.company} ({job.years})</li>
        ))}
      </ul>
    </section>
  );
}
