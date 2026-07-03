import { portfolioData } from "../data/portfolioData";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true }}
        >
          <div className="contact-copy">
            <p className="section-label">Contact</p>
            <h2>Let’s connect.</h2>
            <p>
              I’m open to junior software development roles, internships, and
              collaborative opportunities where I can contribute and continue growing.
            </p>
          </div>

          <div className="contact-list">
            <div className="contact-actions">
              <a href={`mailto:${portfolioData.email}`} className="contact-btn primary">
                Email Me <FaArrowRight />
              </a>
              <a href={`tel:${portfolioData.phone}`} className="contact-btn secondary">
                Call Me <FaPhoneAlt />
              </a>
            </div>

            <div className="contact-item">
              <FaEnvelope />
              <div>
                <span>Email</span>
                <strong>{portfolioData.email}</strong>
              </div>
            </div>

            <div className="contact-item">
              <FaPhoneAlt />
              <div>
                <span>Phone</span>
                <strong>{portfolioData.phone}</strong>
              </div>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt />
              <div>
                <span>Location</span>
                <strong>{portfolioData.location}</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;