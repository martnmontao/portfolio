
export type ProjectStatus = "development";

export const translations = {
  es: {
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      technologies: "Tecnologías",
      contact: "Contacto",
      aria: "Navegación principal",
      open: "Abrir menú",
      close: "Cerrar menú",
    },

    about: {
      subtitle: "Sobre mí",
      title: "Hola, soy Martín Montaño",
      imageAlt: "Foto de Martín Montaño",
      description1:
        "Soy Técnico Universitario en Programación y actualmente estudio Ingeniería en Informática en la UNDAV. También me desempeño como Profesor Auxiliar JTP en UTN FRA, donde dicto Programación I y III.",
      description2:
        "Me interesan el desarrollo Full Stack, la Inteligencia Artificial y el Análisis de Datos. Disfruto aprender nuevas tecnologías, resolver problemas y desarrollar soluciones de software, combinando fundamentos de programación con aprendizaje continuo.",
      info: {
        location: {
          title: "Ubicación",
          items: ["Buenos Aires, Argentina"],
        },
        education: {
          title: "Formación",
          items: [
            "Técnico Universitario en Programación",
            "Ingeniería en Informática (en curso)",
          ],
        },
        experience: {
          title: "Experiencia",
          items: [
            "Profesor Auxiliar JTP - UTN FRA",
            "Programación I y III",
          ],
        },
        orientation: {
          title: "Orientación",
          items: [
            "Desarrollo Full Stack",
            "Inteligencia Artificial",
            "Análisis de Datos",
          ],
        },
      },
    },

    projects: {
      subtitle: "Portfolio / 03",
      title: "Proyectos seleccionados",
      description:
        "Soluciones digitales donde combino desarrollo de software, inteligencia artificial e integración de tecnologías.",
      image: "Captura",
      viewImage: "Ver captura",
      code: "Ver código",
      demo: "Demo",
      status: {
        development: "En desarrollo",
      } satisfies Record<ProjectStatus, string>,
      items: {
        lexora: {
          description:
            "Plataforma de asistencia legal impulsada por IA, orientada a optimizar la elaboración, análisis y consulta de documentos jurídicos. Participé en el desarrollo backend, autenticación y gestión de usuarios, integración con bases de datos y fuentes legales. Desarrollada en un equipo de cuatro integrantes.",
        },
        boardly: {
          description:
            "Aplicación web de reservas de vuelos que permite explorar opciones disponibles y gestionar reservas. Incluye un asistente impulsado por IA y una pasarela de pagos.",
        },
        finconnect: {
          description:
            "Plataforma de servicios financieros diseñada para conectar usuarios con profesionales. Incluye un asistente de IA, pagos mediante Stripe y videollamadas.",
        },
      },
    },

    education: {
      subtitle: "Formación y experiencia",
      title: "Mi recorrido",
      items: [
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
      ],
    },

    technologies: {
      subtitle: "Stack tecnológico / 04",
      title: "Herramientas con las que trabajo",
      description:
        "Tecnologías y herramientas que utilizo para desarrollar aplicaciones, construir APIs, gestionar datos y crear soluciones de software.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de datos",
        tools: "Herramientas y datos",
      },
    },

    contact: {
      subtitle: "Contacto",
      title: "¿Trabajamos juntos?",
      description:
        "Estoy abierto a nuevas oportunidades, proyectos y colaboraciones. Si tenés una propuesta o simplemente querés ponerte en contacto, no dudes en escribirme.",
      button: "Enviar un mensaje",
    },
  },

  en: {
    nav: {
      about: "About me",
      projects: "Projects",
      technologies: "Technologies",
      contact: "Contact",
      aria: "Main navigation",
      open: "Open menu",
      close: "Close menu",
    },

    about: {
      subtitle: "About me",
      title: "Hello, I'm Martín Montaño",
      imageAlt: "Photo of Martín Montaño",
      description1:
        "I hold a University Technician degree in Programming and I am currently studying Computer Engineering at UNDAV. I also work as an Assistant Lecturer (JTP) at UTN FRA, teaching Programming I and III.",
      description2:
        "I am interested in Full Stack Development, Artificial Intelligence and Data Analysis. I enjoy learning new technologies, solving problems and developing software solutions, combining programming fundamentals with continuous learning.",
      info: {
        location: {
          title: "Location",
          items: ["Buenos Aires, Argentina"],
        },
        education: {
          title: "Education",
          items: [
            "University Technician in Programming",
            "Computer Engineering (in progress)",
          ],
        },
        experience: {
          title: "Experience",
          items: [
            "Assistant Lecturer - UTN FRA",
            "Programming I and III",
          ],
        },
        orientation: {
          title: "Focus Areas",
          items: [
            "Full Stack Development",
            "Artificial Intelligence",
            "Data Analysis",
          ],
        },
      },
    },

    projects: {
      subtitle: "Portfolio / 03",
      title: "Selected Projects",
      description:
        "Digital solutions where I combine software development, artificial intelligence and technology integration.",
      image: "Screenshot",
      viewImage: "View screenshot",
      code: "View code",
      demo: "Demo",
      status: {
        development: "In development",
      } satisfies Record<ProjectStatus, string>,
      items: {
        lexora: {
          description:
            "AI-powered legal assistance platform designed to optimize drafting, analysis and consultation of legal documents. I contributed to backend development, authentication and user management, database integration and legal sources. Developed as part of a team of four.",
        },
        boardly: {
          description:
            "Flight booking web application designed to let users explore available options and manage reservations. It includes an AI-powered assistant and payment gateway.",
        },
        finconnect: {
          description:
            "Financial services platform designed to connect users with professional advisors. Includes an AI assistant, Stripe payments and video calls.",
        },
      },
    },

    education: {
      subtitle: "Education and Experience",
      title: "My Journey",
      items: [
        {
          year: "2026 - Present",
          title: "Design Your Future",
          place: "Fundación Pescar + JPMorganChase",
          description:
            "Six-month training program focused on developing skills in Artificial Intelligence and Automation, Web Development, Data and APIs, and Digital Products.",
        },
        {
          year: "2026 - Present",
          title: "Assistant Lecturer (JTP)",
          place: "UTN Regional Faculty Avellaneda",
          description:
            "Assistant lecturer for Programming I and Programming III, contributing to theoretical and practical classes in programming and full-stack web development.",
        },
        {
          year: "2026 - Present",
          title: "Computer Engineering",
          place: "National University of Avellaneda",
          description:
            "Expanding knowledge in software engineering, architecture and modern technologies.",
        },
        {
          year: "2025 - Present",
          title: "Web Developer",
          place: "Freelance / Personal Projects",
          description:
            "Developing web applications using React, TypeScript, Node.js and other modern technologies through personal and academic projects.",
        },
        {
          year: "2023 - 2025",
          title: "University Technician in Programming",
          place: "UTN Regional Faculty Avellaneda",
          description:
            "Training focused on programming, data structures, databases and software development.",
        },
      ],
    },

    technologies: {
      subtitle: "Tech Stack / 04",
      title: "Tools I Work With",
      description:
        "Technologies and tools I use to develop applications, build APIs, manage data and create software solutions.",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools and Data",
      },
    },

    contact: {
      subtitle: "Contact",
      title: "Shall we work together?",
      description:
        "I'm open to new opportunities, projects and collaborations. If you have a proposal or simply want to get in touch, feel free to send me a message.",
      button: "Send a message",
    },
  },
};
