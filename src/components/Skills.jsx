import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";

function Skills() {
  return (
    <section id="skills" className="section section-soft">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Skills</p>
          <h2>Core tools I use to build software.</h2>
        </motion.div>

        <div className="skills-grid">
          {portfolioData.skills.map((group, index) => (
            <motion.div
              key={index}
              className="skill-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              viewport={{ once: true }}
            >
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map((item, i) => (
                  <span key={i} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;