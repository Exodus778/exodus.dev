import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { siGithub, siTiktok, siX } from 'simple-icons';
import { navigation, profile } from './data.js';
import { Brand } from './ui.jsx';

const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    href: profile.github || 'https://github.com/Exodus778',
    path: siGithub.path,
    label: 'EXODUS on GitHub'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    href: 'https://x.com/ExodusonX_',
    path: siX.path,
    label: 'EXODUS on Twitter'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    href: 'https://tiktok.com/@exodus',
    path: siTiktok.path,
    label: 'EXODUS on TikTok'
  }
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(scrollY > 700);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <>
      <footer className="developer-footer">
        <div className="section-shell">
          <div className="footer-inner">
            <div className="footer-top-row">
              <a href="#home" aria-label="EXODUS home footer" className="footer-brand">
                <Brand footer />
              </a>

              <div className="footer-floating-socials" aria-label="Floating social links">
                {socialLinks.map((item, idx) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`floating-social-btn social-${item.id}`}
                    aria-label={item.label}
                    title={item.name}
                    style={{ animationDelay: `${idx * 0.35}s` }}
                  >
                    <svg viewBox="0 0 24 24" className="social-icon-svg" aria-hidden="true">
                      <path d={item.path} />
                    </svg>
                    <span className="sr-only">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-bar">
              <p className="footer-copyright">
                EXODUS © {new Date().getFullYear()}
              </p>
              <div className="footer-links">
                {navigation.map(item => (
                  <a href={item.href} key={item.href}>{item.label}</a>
                ))}
                <a href="#home" className="footer-top-link">Back to top</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        tabIndex={showTop ? 0 : -1}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={17} />
      </button>
    </>
  );
}
