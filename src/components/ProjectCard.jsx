import { useEffect, useRef, useState } from "react";
import "../style/projectcard.css";

// Plays only while on screen; visitors can pause it, and reduced motion starts paused.
function Preview({ src, poster, title }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const video = ref.current;
    if (paused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused]);

  return (
    <div className="project-media">
      <video ref={ref} src={src} poster={poster} loop muted playsInline preload="none" aria-label={`${title} screen recording`} />
      <button type="button" onClick={() => setPaused((p) => !p)} aria-label={`${paused ? "Play" : "Pause"} ${title} preview`}>
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  const { title, description, image, poster, stack = [], liveUrl, repoUrl } = project;

  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}`}>
      {image && <Preview src={image} poster={poster} title={title} />}
      <div className="project-body">
        {featured && <span className="project-badge">Latest</span>}
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="chip-list" aria-label="Tech stack">
          {stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        {(liveUrl || repoUrl) && (
          <div className="project-links">
            {liveUrl && <a className="button" href={liveUrl} target="_blank" rel="noopener noreferrer">Live demo</a>}
            {repoUrl && <a className="button button--quiet" href={repoUrl} target="_blank" rel="noopener noreferrer">Source code</a>}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
