
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import "./Projects.css";

const BASE_URL = import.meta.env.BASE_URL;

const projects = [
  {
    title: "Lexora",
    images: [
      `${BASE_URL}projects/lexora/lexora-1.jpeg`,
      `${BASE_URL}projects/lexora/lexora-2.jpeg`,
      `${BASE_URL}projects/lexora/lexora-3.jpeg`,
      `${BASE_URL}projects/lexora/lexora-4.jpeg`,
      `${BASE_URL}projects/lexora/lexora-5.jpeg`,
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
    status: "development",
  },
  {
    title: "Airvia",
    images: [
      `${BASE_URL}projects/airvia/airvia-1.jpeg`,
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "AI Integration",
      "Stripe",
    ],
    github: "https://github.com/martnmontao/prueba-prompt-pct",
    demo: null,
    status: "development",
  },
  {
    title: "FinConnect",
    images: [
      `${BASE_URL}projects/finconnect/finconnect-1.png`,
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Stripe",
      "AI Integration",
    ],
    github: "#",
    demo: null,
    status: "development",
  },
];

function Projects() {
  const [activeImages, setActiveImages] = useState<Record<string, number>>({});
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
            const translation =
              t.projects.items[
                project.title.toLowerCase() as keyof typeof t.projects.items
              ];

            const activeImage = activeImages[project.title] ?? 0;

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
                  <div className="project-gallery">
                    <motion.img
                      key={project.images[activeImage]}
                      className="project-gallery-main"
                      src={project.images[activeImage]}
                      alt={`${project.title} - ${t.projects.image} ${activeImage + 1}`}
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
                            activeImage === imageIndex ? "selected" : ""
                          }`}
                          onClick={() =>
                            setActiveImages((previous) => ({
                              ...previous,
                              [project.title]: imageIndex,
                            }))
                          }
                          aria-label={`${t.projects.viewImage} ${imageIndex + 1} ${project.title}`}
                          aria-pressed={activeImage === imageIndex}
                        >
                          <img src={image} alt="" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <span className="project-number">0{index + 1}</span>
                </div>

                <div className="project-content">
                  <span className="project-status">
                    {t.projects.status.development}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{translation?.description ?? ""}</p>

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
                      {t.projects.code} <span>↗</span>
                    </a>

                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.projects.demo} <span>↗</span>
                      </a>
                    ) : (
                      <a
                        className="disabled"
                        aria-disabled="true"
                        tabIndex={-1}
                      >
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
