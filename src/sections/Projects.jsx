import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/content";
import "./section-styles/projects.css";

function Projects() {
  const latest = projects.find((p) => p.latest);
  const others = projects.filter((p) => p !== latest);

  return (
    <div className="section-inner">
      <h2 className="section-title">Projects</h2>
      {latest && <ProjectCard project={latest} featured />}
      <div className="projects-grid">
        {others.map((project) => <ProjectCard project={project} key={project.id} />)}
      </div>
    </div>
  );
}

export default Projects;
