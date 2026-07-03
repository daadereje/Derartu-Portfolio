import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="section section-dark">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Education & Leadership</p>
          <h2>Academic foundation and leadership experience that shaped my journey.</h2>
        </motion.div>

        <div className="timeline-grid">
          <motion.div
            className="glass-card timeline-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="timeline-badge">Education</span>
            <h3>{portfolioData.education.degree}</h3>
            <p>{portfolioData.education.school}</p>
            <p>{portfolioData.education.period}</p>
            <p>{portfolioData.education.cgpa}</p>
          </motion.div>

          <motion.div
            className="glass-card timeline-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            viewport={{ once: true }}
          >
            <span className="timeline-badge">Leadership</span>
            <h3>{portfolioData.leadership.role}</h3>
            <p>{portfolioData.leadership.organization}</p>
            <p>{portfolioData.leadership.period}</p>
            <p>{portfolioData.leadership.details}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Education;