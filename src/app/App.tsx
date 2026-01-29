import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import CaseStudies from "./components/CaseStudies";

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0D0115' }}>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <CaseStudies />
        <Projects />
      </main>
    </div>
  );
}