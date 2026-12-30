
import { motion } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import "./Education.css";

function Education() {
  const { t } = useLanguage();

  return (
    <section className="education-section" id="education">
      <motion.div
        className="education-container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.span
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {t.education.subtitle}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
        >
          {t.education.title}
        </motion.h2>

        <div className="timeline">
          {t.education.items.map((item, index) => (
            <motion.div
              className="timeline-item"
              key={item.title}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div
                className="timeline-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
              />

              <motion.div
                className="timeline-content"
                whileHover={{ scale: 1.02, x: 8 }}
                transition={{ type: "spring", stiffness: 250 }}
              >
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Education;
