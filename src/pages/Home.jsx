import { useEffect } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/home/Hero.jsx';
import SkillsMarquee from '../components/home/SkillsMarquee.jsx';
import About from '../components/home/About.jsx';
import Services from '../components/home/Services.jsx';
import WorkCategories from '../components/home/WorkCategories.jsx';
import Experience from '../components/home/Experience.jsx';
import CallMarquee from '../components/CallMarquee.jsx';

export default function Home() {
  usePageMeta(
    'Putra Emirreza Andara — Senior UX & 3D Designer',
    'Portfolio of Putra Emirreza Andara, Senior UX and 3D Designer in West Jakarta with 5+ years of experience.'
  );

  useEffect(() => {
    document.body.classList.add('home-personal');
    return () => document.body.classList.remove('home-personal');
  }, []);

  return (
    <>
      <Hero />
      <SkillsMarquee />
      <About />
      <Services />
      <WorkCategories />
      <Experience />
      <CallMarquee />
    </>
  );
}
