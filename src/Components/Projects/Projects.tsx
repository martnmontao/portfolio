
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import "./Projects.css";

const BASE_URL = import.meta.env.BASE_URL;

const projects = [
  {
    title: "Lexora",
    description:
      "Plataforma de asistencia legal impulsada por inteligencia artificial, orientada a optimizar la elaboración, análisis y consulta de documentos jurídicos. Participación en el desarrollo backend, implementación de autenticación y gestión de usuarios, e integración con bases de datos y fuentes de información jurídica. Proyecto desarrollado en un equipo de 4 integrantes.",
    images: [
      `${BASE_URL}projects/lexora-1.jpeg`,
      `${BASE_URL}projects/lexora-2.jpeg`,
      `${BASE_URL}projects/lexora-3.jpeg`,
      `${BASE_URL}projects/lexora-4.jpeg`,
      `${BASE_URL}projects/lexora-5.jpeg`,
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "TypeORM",
      "JWT",
      "Groq AI",
      "Cloudflare R2",
    ],
    github: "https://github.com/FValentino/lexora-front.git",
    demo: "https://lexora-front-drab.vercel.app/login",
    status: "En desarrollo",
  },
  {
    title: "Boardly",
    description:
      "Aplicación web de reservas de vuelos que permitirá consultar opciones disponibles y gestionar reservas. Contempla la integración de un asistente de inteligencia artificial para brindar soporte a los usuarios y una pasarela de pagos para procesar transacciones.",
    image: "/projects/boardly.png",
    technologies: ["React", "TypeScript", "Node.js", "AI Integration", "Stripe"],
    github: "https://github.com/martnmontao/prueba-prompt-pct",
    demo: null,
    status: "En desarrollo",
  },
  {
    title: "FinConnect",
    description:
      "Plataforma de servicios financieros orientada a conectar usuarios con profesionales de asesoramiento. Contempla un asistente de inteligencia artificial para consultas y orientación financiera, integración de pasarela de pagos mediante Stripe y videollamadas para facilitar las sesiones de asesoramiento.",
    image: "/projects/fintech.png",
    technologies: ["React", "Next.js", "TypeScript", "Supabase", "Stripe", "AI Integration"],
    github: "#",
    demo: null,
    status: "En desarrollo",
  },
];

function Projects() {
  const [activeLexoraImage, setActiveLexoraImage] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="projects-section" id="proyectos">
        <motion.div
          className="projects-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">Portfolio / 03</span>
          <h2>Proyectos seleccionados</h2>
          <p>
            Soluciones digitales donde combino desarrollo de software,
            inteligencia artificial e integración de tecnologías.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`project ${index % 2 !== 0 ? "reverse" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="project-media">
                {project.images ? (
                  <div className="project-gallery">
                    <motion.img
                      key={project.images[activeLexoraImage]}
                      className="project-gallery-main"
                      src={project.images[activeLexoraImage]}
                      alt={`Lexora - Captura ${activeLexoraImage + 1}`}
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="project-gallery-thumbnails">
                      {project.images.map((image, imageIndex) => (
                        <button
                          key={image}
                          type="button"
                          className={`project-gallery-thumbnail ${
                            activeLexoraImage === imageIndex ? "selected" : ""
                          }`}
                          onClick={() => setActiveLexoraImage(imageIndex)}
                          aria-label={`Ver captura ${imageIndex + 1} de Lexora`}
                          aria-pressed={activeLexoraImage === imageIndex}
                        >
                          <img src={image} alt="" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <img src={project.image} alt={`Captura de ${project.title}`} />
                )}

                <span className="project-number">0{index + 1}</span>
              </div>

              <div className="project-content">
                <span className="project-status">{project.status}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <ul className="project-tech">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-buttons">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver código <span>↗</span>
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Demo <span>↗</span>
                    </a>
                  ) : (
                    <a
                      className="disabled"
                      aria-disabled="true"
                      tabIndex={-1}
                    >
                      Demo <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}

export default Projects;
