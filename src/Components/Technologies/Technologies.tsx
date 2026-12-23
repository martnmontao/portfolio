import { motion, MotionConfig } from "motion/react";
import "./Technologies.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaAngular,
  FaChartBar,
} from "react-icons/fa";

import {
  SiTypescript,
  SiPostgresql,
  SiMysql,
  SiSupabase,
  SiFirebase,
  SiExpress,
  SiPostman,
  SiPrisma,
} from "react-icons/si";

const categories = [
  {
    title: "Frontend",
    technologies: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "React", icon: <FaReact /> },
      { name: "Angular", icon: <FaAngular /> },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "Prisma", icon: <SiPrisma /> },
      { name: "Python", icon: <FaPython /> },
    ],
  },
  {
    title: "Bases de datos",
    technologies: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Supabase", icon: <SiSupabase /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
  },
  {
    title: "Herramientas y datos",
    technologies: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Power BI", icon: <FaChartBar /> },
    ],
  },
];

function Technologies() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="technologies-section" id="tecnologias">
        <motion.div
          className="technologies-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">Stack tecnológico / 04</span>
          <h2>Herramientas con las que trabajo</h2>
          <p className="technologies-description">
            Tecnologías y herramientas que utilizo para desarrollar
            aplicaciones, construir APIs, gestionar datos y crear
            soluciones de software.
          </p>
        </motion.div>

        <div className="technologies-container">
          {categories.map((category, index) => (
            <motion.div
              className="technology-category"
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="category-title">
                <span>0{index + 1}</span>
                {category.title}
              </h3>

              <div className="technologies-grid">
                {category.technologies.map((tech) => (
                  <motion.article
                    className="technology-card"
                    key={tech.name}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="technology-icon">{tech.icon}</div>
                    <h4>{tech.name}</h4>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}

export default Technologies;
