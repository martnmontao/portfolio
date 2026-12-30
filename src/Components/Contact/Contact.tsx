
import { motion, MotionConfig } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const { t } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <section className="contact-section" id="contact">
        <motion.div
          className="contact-container"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">
            {t.contact.subtitle}
          </span>

          <h2>{t.contact.title}</h2>

          <p>{t.contact.description}</p>

          <div className="contact-links">
            <a href="mailto:martinmontano455@gmail.com">
              <FaEnvelope aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href="https://github.com/martnmontao"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/martinmontanodev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>

          <motion.a
            href="mailto:martinmontano455@gmail.com"
            className="contact-button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            {t.contact.button}
          </motion.a>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default Contact;
