import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Banner from './sections/banner'
import Projects from './sections/Projects'
import Technologies from './sections/technologies'
import About from './sections/about'

function App() {
  return (
    <>
      <a className="button skip-link" href="#projects">Skip to projects</a>
      <Navbar />
      <main>
        <section id="top">
          <Banner />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="tech">
          <Technologies />
        </section>
        <section id="about">
          <About />
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
