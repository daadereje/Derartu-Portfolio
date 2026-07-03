import { portfolioData } from "../data/portfolioData";
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">About</p>
          <h2>A portfolio built around strengths.</h2>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
        >
          <p>{portfolioData.about}</p>
        </motion.div>

        <div className="about-highlights">
          {portfolioData.highlights.map((item, index) => (
            <motion.div
              key={index}
              className="mini-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;