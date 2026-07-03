import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Projects</p>
          <h2>Selected work that represents what I can build and contribute to.</h2>
        </motion.div>

        <div className="projects-grid">
          {portfolioData.projects.map((project, index) => (
            <motion.article
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <span className="project-badge">{project.subtitle}</span>
              <h3>{project.title}</h3>
              <p className="project-role">{project.role}</p>
              <p className="project-description">{project.description}</p>

              <div className="tag-list">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;