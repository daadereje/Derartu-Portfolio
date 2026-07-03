import { FaMoon, FaSun } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#hero" className="brand">
          <span className="brand-mark">D</span>
          <div className="brand-text">
            <strong>{portfolioData.shortName}</strong>
            <span>{portfolioData.title}</span>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <div className="nav-status">
            <span className="status-dot" />
            Available for work
          </div>
        </div>

        <a href="#contact" className="nav-cta">
          Let’s Talk
        </a>
      </div>
    </header>
  );
}

export default Navbar;