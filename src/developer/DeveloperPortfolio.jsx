import { useEffect } from 'react';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import WorkSection from './WorkSection.jsx';
import { AboutSection, ExpertiseSection, ProcessSection } from './Sections.jsx';
import StackSection from './StackSection.jsx';
import ContactSection from './ContactSection.jsx';
import Footer from './Footer.jsx';
import { useReveal } from '../hooks.js';

export default function DeveloperPortfolio() {
  useReveal();
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled || !location.hash) return;
      const element = document.getElementById(location.hash.slice(1));
      if (element) requestAnimationFrame(() => element.scrollIntoView({ behavior: 'instant', block: 'start' }));
    });
    return () => { cancelled = true; };
  }, []);
  return <><a className="skip-link" href="#portfolio-content">Skip to content</a><Header /><main id="portfolio-content" tabIndex="-1"><Hero /><AboutSection /><WorkSection /><ExpertiseSection /><StackSection /><ProcessSection /><ContactSection /></main><Footer /></>;
}
