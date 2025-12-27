import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Philosophy from '@/components/Philosophy';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden bg-dark-base">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Philosophy />
      <Contact />
    </main>
  );
}
