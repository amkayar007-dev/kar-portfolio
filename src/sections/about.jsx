import { about } from "../data/content";
import "./section-styles/about.css";

function About() {
  return (
    <div className="section-inner about-container">
      <h2 className="section-title">A bit about me</h2>

      <div className="about-layout">
        <img src={about.image} alt={about.imageAlt} />

        <div className="about-text">
          <p>{about.description}</p>
          <p className="about-tldr">
            <strong>TL;DR</strong> {about.tldr}
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
