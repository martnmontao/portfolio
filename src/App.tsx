
import Header from './Components/Header/Header'
import AboutMe from './Components/AboutMe/AboutMe'
import Technologies from './Components/Technologies/Technologies'
import Education from './Components/Education/Education'
import Projects from './Components/Projects/Projects'
import Contact from './Components/Contact/Contact'

import './App.css'

const symbols = ['{ }', '</>', '01', ';', '=>', '()', '[ ]', '&&', 'const', 'import', 'return', 'API', 'JS', 'TS', 'React']

function App() {
  return (
    <>
      <div className="background">
        {Array.from({ length: 40 }).map((_, index) => (
          <span
            key={index}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 12}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
              fontSize: `${12 + Math.random() * 10}px`,
            }}
          >
            {symbols[Math.floor(Math.random() * symbols.length)]}
          </span>
        ))}
      </div>

      <Header />
      <AboutMe />
      <Education />
      <Projects />
      <Technologies />
      <Contact />
    </>
  )
}

export default App
