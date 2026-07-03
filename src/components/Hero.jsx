import { portfolioData } from "../data/portfolioData";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-layout">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="hero-kicker">Portfolio</span>
          <h1>{portfolioData.name}</h1>
          <h2>
            {portfolioData.title} <span>• {portfolioData.roleLine}</span>
          </h2>
          <p>{portfolioData.heroSummary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              View Projects <FaArrowRight />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me <FaEnvelope />
            </a>
          </div>

          <div className="hero-stats">
            {portfolioData.stats.map((stat, index) => (
              <div key={index}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          viewport={{ once: true }}
        >
          <div className="hero-avatar">
            <div className="avatar-ring" />
            <div className="avatar-circle">D</div>
          </div>

          <span className="hero-card-label">Currently</span>
          <h3>Open to junior software opportunities</h3>
          <p>
            Interested in frontend, full-stack, and software development roles
            where I can contribute, grow, and build practical products.
          </p>

          <div className="hero-meta">
            <div>
              <span>Location</span>
              <strong>{portfolioData.location}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{portfolioData.email}</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;