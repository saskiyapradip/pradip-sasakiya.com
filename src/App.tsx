import { useReveal } from '@/hooks/useReveal';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Work from '@/sections/Work';
import Expertise from '@/sections/Expertise';
import Journey from '@/sections/Journey';
import Architecture from '@/sections/Architecture';
import Contact from '@/sections/Contact';
import PersonSchema from "./seo/PersonSchema";

function App() {
  useReveal();

  return (
    <>
    <PersonSchema />
    <div className="relative min-h-screen bg-ink-950">
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Expertise />
        <Journey />
        <Architecture />
        <Contact />
      </main>
      <Footer />
    </div>
    </>
  );
}

export default App;
