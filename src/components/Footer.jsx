import { portfolioData } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p>© 2026 {portfolioData.name}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;