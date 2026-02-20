import { useEffect, useRef, useState } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Properties from './components/Properties';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import FloatingNav from './components/FloatingNav';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <ParallaxProvider>
        <CustomCursor />
        <FloatingNav />
        <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.8s ease' }}>
          <Navbar />
          <Hero />
          <Services />
          <Properties />
          <Gallery />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </ParallaxProvider>
    </>
  );
}

export default App;
