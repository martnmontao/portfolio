
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./Header.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  const LINKS = [
    { id: "sobre-mi", label: t.nav.about },
    { id: "proyectos", label: t.nav.projects },
    { id: "tecnologias", label: t.nav.technologies },
    { id: "contacto", label: t.nav.contact },
  ];

  return (
    <header className="header">
      <nav className="nav" aria-label={t.nav.aria}>
        <a className="brand" href="#sobre-mi" onClick={() => setIsOpen(false)}>
          Martín Montaño<span>.</span>
        </a>

        <button
          type="button"
          className={`menu-btn ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? t.nav.close : t.nav.open}
          aria-expanded={isOpen}
          aria-controls="menu"
        >
          <span />
          <span />
        </button>

        <ul id="menu" className={`menu ${isOpen ? "active" : ""}`}>
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setIsOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="language-btn"
          onClick={toggleLanguage}
          aria-label={language === "es" ? "Switch to English" : "Cambiar a español"}
        >
          {language === "es" ? "EN" : "ES"}
        </button>
      </nav>
    </header>
  );
}

export default Header;
