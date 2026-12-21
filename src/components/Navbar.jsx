import { useEffect, useState } from "react";
import { useScrollSpy } from "../hooks/scrollspy";
import { profile, navLinks } from "../data/content";
import styles from "../style/navbar.module.css";

// "top" is watched too, so no link stays highlighted while the banner is in view.
const spyIds = ["top", ...navLinks.map((l) => l.id)];

export default function Navbar() {
  const activeId = useScrollSpy(spyIds);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const cls = [styles.nav, (scrolled || menuOpen) && styles.solid]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={cls} aria-label="Main">
      <a href="#top" className={styles.brand} onClick={() => setMenuOpen(false)}>
        {profile.name}
      </a>

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
        onClick={() => setMenuOpen((o) => !o)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <ul id="nav-links" className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
        {navLinks.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeId === id ? styles.active : ""}
              aria-current={activeId === id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
