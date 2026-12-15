import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import CaseStudies from './components/CaseStudies.jsx';
import Experience from './components/Experience.jsx';
import Capabilities from './components/Capabilities.jsx';
import Freelance from './components/Freelance.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="site-shell">
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <CaseStudies />
        <Experience />
        <Capabilities />
        <Freelance />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
