import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useHeroParallax } from '../hooks.js';
import { useHeroMotion } from './useHeroMotion.js';
import { CardGlyph, heroCards } from './heroCards.jsx';
import { Button } from './ui.jsx';

export default function Hero() {
  const ref = useRef(null);
  useHeroParallax(ref);
  useHeroMotion(ref);

  return (
    <section ref={ref} id="home" className="site-hero hero-reveal" aria-label="Full stack web developer introduction">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-kicker"><span />Full stack web developer</div>

      <div className="hero-title-scene">
        {Array.from({ length: 18 }, (_, index) => 18 - index).map((depth) => (
          <span
            key={depth}
            aria-hidden="true"
            className="hero-title-echo"
            style={{
              WebkitTextStroke: `1.3px rgba(255,255,255,${Math.max(0.015, 0.23 * 0.86 ** (depth - 1))})`,
              transform: `translateY(${depth * 0.115}em)`,
              '--par': depth * 2.8,
              '--ph': depth * 0.4,
            }}
          >
            Full Stack
          </span>
        ))}
        <h1><span>Full Stack</span><span className="sr-only"> Developer</span></h1>
      </div>

      <div className="hero-cards" aria-hidden="true">
        {heroCards.map((card) => (
          <article
            key={card.id}
            className={`hero-card side-${card.side} row-${card.row}${card.phone ? ` ph-${card.phone}` : ''}`}
            data-side={card.side}
            data-depth={card.depth}
          >
            <header><span className="hc-dotrow"><i /><i /><i /></span><span>{card.meta}</span></header>
            <CardGlyph kind={card.kind} />
            <footer>{card.title}</footer>
          </article>
        ))}
      </div>

      <div className="hero-portrait-wrap">
        <img
          src="/images/developer/exodus-portrait-neon.webp"
          className="hero-portrait"
          alt="Portrait of the developer behind EXODUS"
          width="768"
          height="1365"
          fetchPriority="high"
        />
        <div className="portrait-bottom-fade" />
      </div>

      <div className="hero-copy">
        <p className="hero-copy-eyebrow">Design sense. Engineering discipline.</p>
        <h2>Websites that perform.<br /><span>Products that last.</span></h2>
        <p>I build the interface and the systems behind it, so what ships is fast, accessible and ready to grow.</p>
        <div className="hero-buttons">
          <Button href="#work" variant="white">See the work</Button>
          <Button href="#contact" variant="text">Start a conversation</Button>
        </div>
      </div>

      <a href="#about" className="scroll-cue"><span>See what sits underneath</span><ArrowDown size={15} /></a>
      <div className="hero-side-note" aria-hidden="true"><span>Engineered for outcomes</span><i /><span>Measured in every layer</span></div>
    </section>
  );
}
