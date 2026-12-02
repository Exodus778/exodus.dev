import { useEffect } from 'react';

// Hero choreography. Cards sit on fixed left/right rails so they never drift
// behind the portrait. GSAP handles entrance, idle float, pointer parallax and
// the scroll hand-off; CSS owns the rail geometry per breakpoint.
export function useHeroMotion(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let ctx;
    let disposed = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context((self) => {
        const cards = self.selector('.hero-card');
        const media = gsap.matchMedia();

        // ---- static fallback -------------------------------------------------
        media.add('(prefers-reduced-motion: reduce)', () => {
          gsap.set(cards, { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 });
          gsap.set('.hc-ring', { strokeDashoffset: 34 });
        });

        // ---- full choreography ----------------------------------------------
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

          intro.from(cards, {
            opacity: 0,
            scale: 0.84,
            y: (i) => (i % 2 ? 34 : -28),
            x: (i, el) => (el.dataset.side === 'l' ? -46 : 46),
            rotate: (i, el) => (el.dataset.side === 'l' ? -7 : 7),
            duration: 1.05,
            stagger: { each: 0.075, from: 'random' },
          });

          // score ring draws itself once the card has landed
          intro.fromTo('.hc-ring', { strokeDashoffset: 119 }, { strokeDashoffset: 34, duration: 1.1, ease: 'power2.inOut' }, '-=0.55');

          // ---- idle float: each card on its own rhythm -----------------------
          // On phones only three cards remain, so they also drift sideways to
          // read as genuinely floating around the portrait rather than pinned.
          const phone = window.matchMedia('(max-width: 599px)').matches;
          cards.forEach((card, i) => {
            const amp = 5 + (i % 3) * 2.6;
            gsap.to(card, {
              yPercent: amp,
              rotate: card.dataset.side === 'l' ? -1.6 : 1.6,
              duration: 3.4 + i * 0.37,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: i * 0.22,
            });
            if (phone) {
              // xPercent, not x: the intro timeline owns x, and two tweens on
              // one property fight each other every tick
              gsap.to(card, {
                xPercent: card.dataset.side === 'l' ? 5 : -5,
                duration: 4.6 + i * 0.52,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                delay: i * 0.4,
              });
            }
          });

          // ---- pointer parallax (fine pointers only) -------------------------
          const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
          let detachPointer;
          if (fine.matches) {
            const movers = cards.map((card) => ({
              el: card,
              depth: parseFloat(card.dataset.depth) || 1,
              toX: gsap.quickTo(card, 'x', { duration: 0.85, ease: 'power3' }),
              toY: gsap.quickTo(card, 'y', { duration: 0.85, ease: 'power3' }),
            }));
            const onMove = (event) => {
              const r = scope.getBoundingClientRect();
              const nx = ((event.clientX - r.left) / r.width) * 2 - 1;
              const ny = ((event.clientY - r.top) / r.height) * 2 - 1;
              for (const m of movers) {
                m.toX(nx * 26 * m.depth);
                m.toY(ny * 18 * m.depth);
              }
            };
            window.addEventListener('mousemove', onMove, { passive: true });
            detachPointer = () => window.removeEventListener('mousemove', onMove);
          }

          // ---- scroll hand-off: drift outward and fade as the hero leaves ----
          const out = gsap.timeline({
            scrollTrigger: { trigger: scope, start: 'bottom 92%', end: 'bottom 28%', scrub: 0.6 },
          });
          out.to(cards, {
            opacity: 0,
            xPercent: (i, el) => (el.dataset.side === 'l' ? -24 : 24),
            yPercent: -10,
            scale: 0.95,
            ease: 'none',
            stagger: { each: 0.03, from: 'center' },
          });

          return () => detachPointer?.();
        });

        return () => media.revert();
      }, scope);
    })();

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [scopeRef]);
}
