import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import RunningText from '@/components/RunningText';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Portfolio from '@/components/Portfolio';
import Journey from '@/components/Journey';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className='relative min-h-screen overflow-hidden bg-black'>
      <Navbar />

      <Hero />

      <RunningText />

      <About />

      <Skills />

      <Portfolio />

      <Journey />

      <Testimonials />

      <FAQ />

      <Contact />
    </main>
  );
}
