
import { motion } from "motion/react";
import "./Education.css";

const education = [
  {
    year: "2026 - Actualidad",
    title: "Diseña tu futuro",
    place: "Fundación Pescar + JPMorganChase",
    description:
      "Programa de formación de seis meses orientado al desarrollo de habilidades en Inteligencia Artificial y Automatización, Desarrollo Web, Datos y APIs y Productos Digitales.",
  },
  {
    year: "2026 - Actualidad",
    title: "Profesor Auxiliar JTP",
    place: "UTN Facultad Regional Avellaneda",
    description:
      "Profesor auxiliar en Programación I y Programación III, colaborando en clases teóricas y prácticas de programación y desarrollo web full stack.",
  },
  {
    year: "2026 - Actualidad",
    title: "Ingeniería en Informática",
    place: "Universidad Nacional de Avellaneda",
    description:
      "Profundizando conocimientos en ingeniería de software, arquitectura y tecnologías modernas.",
  },
  {
    year: "2025 - Actualidad",
    title: "Desarrollador Web",
    place: "Freelance / Proyectos Personales",
    description:
      "Desarrollo de aplicaciones web utilizando React, TypeScript, Node.js y otras tecnologías modernas, creando proyectos personales y académicos.",
  },
  {
    year: "2023 - 2025",
    title: "Tecnicatura Universitaria en Programación",
    place: "UTN Facultad Regional Avellaneda",
    description:
      "Formación enfocada en programación, estructuras de datos, bases de datos y desarrollo de software.",
  },
];

function Education() {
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
          Formación y experiencia
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
        >
          Mi recorrido
        </motion.h2>

        <div className="timeline">
          {education.map((item, index) => (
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
