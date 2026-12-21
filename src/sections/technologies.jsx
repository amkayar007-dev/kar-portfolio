import { techGroups, workplaces } from "../data/content";
import "./section-styles/technologies.css";

function Technologies() {
  return (
    <div className="section-inner">
      <h2 className="section-title">Technologies I’ve worked with</h2>
      {techGroups.map(({ label, items }) => (
        <div className="tech-group" key={label}>
          <h3>{label}</h3>
          <ul>
            {items.map(([name, Icon]) => (
              <li key={name}><Icon aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </div>
      ))}

      {workplaces.length > 0 && (
        <div className="tech-group">
          <h3>Where I’ve worked</h3>
          <ul>
            {workplaces.map(({ name, logo }) => (
              <li key={name}>{logo && <img src={logo} alt="" />}{name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Technologies;
