import { useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import TrustStrip from './components/sections/TrustStrip';
import VideoIntro from './components/sections/VideoIntro';
import Offer from './components/sections/Offer';
import HowItWorks from './components/sections/HowItWorks';
import Niches from './components/sections/Niches';
import CaseStudy from './components/sections/CaseStudy';
import Roadmap from './components/sections/Roadmap';
import Founder from './components/sections/Founder';
import InstagramReels from './components/sections/InstagramReels';
import FAQ from './components/sections/FAQ';
import LeadForm from './components/sections/LeadForm';
import FinalCTA from './components/sections/FinalCTA';
import Footer from './components/sections/Footer';
import CustomCursor from './components/effects/CustomCursor';
import LiquidBackground from './components/effects/LiquidBackground';

gsap.registerPlugin(ScrollTrigger);

function Landing() {
  useEffect(() => {
    document.title = 'MHS-ScaleOps · Build expert-led online training businesses';

    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    // Hook Lenis into GSAP ticker
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // ScrollTrigger proxy
    lenis.on('scroll', ScrollTrigger.update);

    // Cinematic section reveal — lines slide up from overflow:hidden mask
    const revealEls = document.querySelectorAll('[data-reveal]');
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    // Staggered children reveal
    const staggerGroups = document.querySelectorAll('[data-stagger]');
    staggerGroups.forEach((group) => {
      const children = group.children;
      gsap.fromTo(
        children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    // Parallax layers
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      gsap.to(el, {
        y: () => -ScrollTrigger.maxScroll(window) * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'max',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div className="App min-h-screen text-white relative overflow-x-hidden" data-testid="landing-page">
      <LiquidBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <VideoIntro />
        <Offer />
        <HowItWorks />
        <Niches />
        <CaseStudy />
        <Roadmap />
        <Founder />
        <InstagramReels />
        <FAQ />
        <LeadForm />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}
