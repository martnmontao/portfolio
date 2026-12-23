
import { motion, MotionConfig } from "motion/react";
import "./AboutMe.css";
const profileImg = "../../public/img-me.jpg"
const INFO = [
  {
    title: "Ubicación",
    items: ["CABA, Buenos Aires, Argentina"],
  },
  {
    title: "Formación",
    items: [
      "Técnico Universitario en Programación",
      "Ingeniería en Informática (en curso)",
    ],
  },
  {
    title: "Experiencia",
    items: [
      "Profesor Auxiliar JTP - UTN FRA",
      "Programación I y III",
    ],
  },
  {
    title: "Orientación",
    items: [
      "Desarrollo Full Stack",
      "Inteligencia Artificial",
      "Análisis de datos",
    ],
  },
];

function AboutMe() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="about" id="sobre-mi">
        <div className="about-image">
          { <img src={profileImg} alt="Martín Montaño" />}

        </div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-subtitle">Sobre mí</span>

          <h2>Hola, soy Martín Montaño</h2>

          <p>
            Soy Técnico Universitario en Programación y estudiante
            de Ingeniería en Informática en la UNDAV. Actualmente me
            desempeño como Profesor Auxiliar JTP en la UTN FRA,
            participando en el dictado de las asignaturas
            Programación I y III.
          </p>

          <p>
            Me interesa el desarrollo Full Stack, la Inteligencia
            Artificial y el análisis de datos. Disfruto aprender
            nuevas tecnologías, resolver problemas y desarrollar
            soluciones de software, combinando fundamentos de
            programación con aprendizaje continuo.
          </p>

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
