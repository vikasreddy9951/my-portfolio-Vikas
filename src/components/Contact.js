
import React from "react";

export default function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <p>Email: <a href="mailto:email@example.com">email@example.com</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer">linkedin.com/in/username</a></p>
      <p>GitHub: <a href="https://github.com/username" target="_blank" rel="noreferrer">github.com/username</a></p>
      <p><a href="/resume.pdf" download style={{color:"#ff6600"}}>📄 Download My Resume</a></p>
    </section>
  );
}
