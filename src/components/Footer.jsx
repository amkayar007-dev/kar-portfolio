import { profile } from "../data/content";
import "../style/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
    </footer>
  );
}
