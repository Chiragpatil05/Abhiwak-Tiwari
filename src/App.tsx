import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import BentoGrid from './components/BentoGrid';
import Story from './components/Story';
import Strengths from './components/Strengths';
import CaseStudies from './components/CaseStudies';
import Process from './components/Process';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import Contact from './components/Contact';
import YouTube from './components/YouTube';
import Preloader from './components/Preloader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <Preloader isLoading={isLoading} />
      <Hero />
      <Philosophy />
      <BentoGrid />
      <YouTube />
      <Story />
      <Strengths />
      <CaseStudies />
      <Process />
      <WhyWorkWithMe />
      <Contact />
    </div>
  );
}

export default App;
