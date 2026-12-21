import bannerImg from "../assets/industrial.jpg";
import { profile } from "../data/content";
import "./section-styles/banner.css";

function Banner() {
  return (
    <div className="banner">
      <div className="banner-text">
        <h1>{profile.name}</h1>
        <p>{profile.role}. I build backend-focused web apps and freelance for small businesses.</p>
        <div className="banner-actions">
          <a className="button" href="#projects">View my projects</a>
          <a className="button button--github" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub profile
          </a>
        </div>
      </div>
      <img src={bannerImg} alt="" />
    </div>
  );
}

export default Banner;
