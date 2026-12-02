import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from './data.js';
import { Brand, Button } from './ui.jsx';
import { useScrollLock } from '../hooks.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuRef = useRef(null);
  const trigger = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id === 'home' ? '' : entry.target.id); }, { rootMargin: '-20% 0px -60% 0px' });
    navigation.forEach(item => { const element = document.querySelector(item.href); if (element) observer.observe(element); });
    const home = document.getElementById('home');
    if (home) observer.observe(home);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = event => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
      if (event.key === 'Tab') {
        const items = [trigger.current, ...menuRef.current.querySelectorAll('a')];
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
      }
    };
    const resize = () => { if (innerWidth >= 900) setOpen(false); };
    window.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('resize', resize); };
  }, [open]);

  const navigate = (event, href) => {
    event.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      history.pushState(null, '', href);
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return <header className="site-header"><nav className="nav-shell" aria-label="Main navigation">
    <a href="#home" aria-label="EXODUS home" className="brand-link" onClick={event => navigate(event, '#home')}><Brand /></a>
    <div className="desktop-navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={event => navigate(event, item.href)} aria-current={active === item.href.slice(1) ? 'location' : undefined}>{item.label}</a>)}</div>
    <div className="nav-actions"><Button href="#contact" variant="small" onClick={event => navigate(event, '#contact')}>Let's talk</Button><button ref={trigger} type="button" className="mobile-toggle icon-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X size={21} /> : <Menu size={21} />}</button></div>
  </nav>
    {open && <div id="mobile-navigation" ref={menuRef} className="mobile-navigation"><span className="mobile-menu-label">Explore EXODUS</span>{navigation.map((item, index) => <a href={item.href} key={item.href} onClick={event => navigate(event, item.href)}><span><small>{String(index + 1).padStart(2, '0')}</small>{item.label}</span><ArrowUpRight size={25} /></a>)}<p>Thoughtful websites. Complete experiences.</p></div>}
  </header>;
}
