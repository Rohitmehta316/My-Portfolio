import Navbar, { sections } from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useTheme, useActiveSection } from "./hooks";
export default function App() {
  const [dark, toggle] = useTheme();
  const active = useActiveSection(["home", ...sections]);
  return (
    <>
      <Navbar active={active} dark={dark} toggle={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
