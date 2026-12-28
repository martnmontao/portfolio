
import { useState } from "react";
import "./Header.css";

const LINKS = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "tecnologias", label: "Tecnologías" },
  { id: "contacto", label: "Contacto" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <nav className="nav" aria-label="Principal">
        <a className="brand" href="#sobre-mi" onClick={() => setIsOpen(false)}>
          Martín Montaño<span>.</span>
        </a>

        <button
          type="button"
          className={`menu-btn ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="menu"
        >
          <span />
          <span />
        </button>

        <ul id="menu" className={`menu ${isOpen ? "active" : ""}`}>
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
