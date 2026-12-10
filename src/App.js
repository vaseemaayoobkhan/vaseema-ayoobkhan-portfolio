import './App.css';
import About from './screens/Components/about/about';
import Contact from './screens/Components/contact/Contact';
import Experience from './screens/Components/experience/experience';
import Header from './screens/Components/header/Header';
import HeroSection from './screens/Components/HeroSection/HeroSection';
import Projects from './screens/Components/projects/Projects';
import Skills from './screens/Components/skills/Skill';

function App() {
  return (
    <>
     <Header />
     <HeroSection />
     <About />
     <Skills />
     <Experience />
     <Projects />
     <Contact />
    </>
    );
}

export default App;
