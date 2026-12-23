import Header from './Components/Header/Header'
import AboutMe from './Components/AboutMe/AboutMe'
import Technologies from './Components/Technologies/Technologies'
import Education from './Components/Education/Education'
import Projects from './Components/Projects/Projects'
import Contact from './Components/Contact/Contact'

import './App.css'

function App() {
  //const [count, setCount] = useState(0)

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
            width: `${2 + Math.random() * 6}px`,
            height: `${2 + Math.random() * 6}px`,
          }}
        />
      ))}
    </div>
      <Header></Header>
      <AboutMe></AboutMe>
      <Education></Education>
      <Projects></Projects>
      <Technologies></Technologies>
      <Contact></Contact>
    </>
  )
}

export default App
