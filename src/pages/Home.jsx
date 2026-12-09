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
    'Putra Emirreza Andara | Senior UX & 3D Designer',
    'Putra Emirreza Andara is a Senior UX and 3D Designer in West Jakarta. UX and UI for web and mobile products, 3D product models and branding.'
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
