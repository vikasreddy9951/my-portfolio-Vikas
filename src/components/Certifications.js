
import React from 'react';

function Certifications() {
  const certs = ["Oracle Java Certification", "AWS Cloud Practitioner", "AI Foundations IBM"];
  return (
    <section>
      <h2>Certifications</h2>
      <ul>
        {certs.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
    </section>
  );
}

export default Certifications;