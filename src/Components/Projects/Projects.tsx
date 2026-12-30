
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import "./Projects.css";

const BASE_URL = import.meta.env.BASE_URL;

const projects = [
  {
    title: "Lexora",
    images: [
      `${BASE_URL}projects/lexora-1.jpeg`,
      `${BASE_URL}projects/lexora-2.jpeg`,
      `${BASE_URL}projects/lexora-3.jpeg`,
      `${BASE_URL}projects/lexora-4.jpeg`,
      `${BASE_URL}projects/lexora-5.jpeg`,
    ],
    technologies: [
      "Next.js", "React", "TypeScript", "Node.js",
      "Tailwind CSS", "PostgreSQL", "Supabase", "TypeORM",
      "JWT", "Groq AI", "Cloudflare R2",
    ],
    github: "https://github.com/FValentino/lexora-front.git",
    demo: "https://lexora-front-drab.vercel.app/login",
    status: "development",
  },
  {
    title: "Boardly",
    image: `${BASE_URL}projects/boardly.png`,
    technologies: ["React", "TypeScript", "Node.js", "AI Integration", "Stripe"],
    github: "https://github.com/martnmontao/prueba-prompt-pct",
    demo: null,
    status: "development",
  },
  {
    title: "FinConnect",
    image: `${BASE_URL}projects/fintech.png`,
    technologies: ["React", "Next.js", "TypeScript", "Supabase", "Stripe", "AI Integration"],
    github: "#",
    demo: null,
    status: "development",
  },
];

function Projects() {
  const [activeLexoraImage, setActiveLexoraImage] = useState(0);
  const { t } = useLanguage();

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
          <span className="section-subtitle">{t.projects.subtitle}</span>
          <h2>{t.projects.title}</h2>
          <p>{t.projects.description}</p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => {
            const translation = t.projects.items[project.title.toLowerCase() as keyof typeof t.projects.items];

            return (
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
                        alt={`${project.title} - ${t.projects.image} ${activeLexoraImage + 1}`}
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
                            aria-label={`${t.projects.viewImage} ${imageIndex + 1} ${project.title}`}
                            aria-pressed={activeLexoraImage === imageIndex}
                          >
                            <img src={image} alt="" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <img src={project.image} alt={`${t.projects.image} ${project.title}`} />
                  )}

                  <span className="project-number">0{index + 1}</span>
                </div>

                <div className="project-content">
                  <span className="project-status">
                   {t.projects.status.development}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{translation.description}</p>

                  <ul className="project-tech">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="project-buttons">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      {t.projects.code} <span>↗</span>
                    </a>

                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        {t.projects.demo} <span>↗</span>
                      </a>
                    ) : (
                      <a className="disabled" aria-disabled="true" tabIndex={-1}>
                        {t.projects.demo} <span>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}

export default Projects;
