
import { motion, MotionConfig } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import "./AboutMe.css";

function AboutMe() {
  const { t } = useLanguage();

  const INFO = [
    {
      title: t.about.info.location.title,
      items: t.about.info.location.items,
    },
    {
      title: t.about.info.education.title,
      items: t.about.info.education.items,
    },
    {
      title: t.about.info.experience.title,
      items: t.about.info.experience.items,
    },
    {
      title: t.about.info.orientation.title,
      items: t.about.info.orientation.items,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="about" id="sobre-mi">
        <div className="about-image">
          <img
            src={`${import.meta.env.BASE_URL}img-me.png`}
            alt={t.about.imageAlt}
          />
        </div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-subtitle">
            {t.about.subtitle}
          </span>

          <h2>{t.about.title}</h2>

          <p>{t.about.description1}</p>

          <p>{t.about.description2}</p>

          <dl className="about-info">
            {INFO.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>

                {items.map((text) => (
                  <dd key={text}>{text}</dd>
                ))}
              </div>
            ))}
          </dl>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default AboutMe;
