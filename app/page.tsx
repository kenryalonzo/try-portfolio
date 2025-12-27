import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden bg-dark-base">
      <Navbar />
      <Hero />
      {/* Sections suivantes à venir */}
    </main>
  );
}
