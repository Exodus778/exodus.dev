import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  siReact, siTypescript, siNodedotjs, siPostgresql, siTailwindcss,
  siDocker, siGit, siVite, siGraphql, siRedis,
} from 'simple-icons';
import { SectionHeading } from './ui.jsx';

// Official marks and official hex values come straight from simple-icons, so
// nothing here is an approximation. Each mark is rendered unaltered in its own
// brand colour; the surrounding chrome stays on the purple theme.
const stack = [
  { icon: siReact, role: 'Interface' },
  { icon: siTypescript, role: 'Type safety' },
  { icon: siTailwindcss, role: 'Styling' },
  { icon: siVite, role: 'Tooling' },
  { icon: siNodedotjs, role: 'Runtime' },
  { icon: siGraphql, role: 'API layer' },
  { icon: siPostgresql, role: 'Database' },
  { icon: siRedis, role: 'Caching' },
  { icon: siDocker, role: 'Containers' },
  { icon: siGit, role: 'Version control' },
];

// Joins tile centres to their immediate neighbour on each axis, so the overlay
// traces the grid the browser actually laid out rather than an assumed column
// count. Returns segments in grid local coordinates.
function measureLinks(grid) {
  const box = grid.getBoundingClientRect();
  const points = [...grid.querySelectorAll('.ts-tile')].map((tile) => {
    const b = tile.getBoundingClientRect();
    return { x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2 };
  });

  const segments = [];
  const join = (list, axis) => {
    const buckets = new Map();
    for (const p of list) {
      const key = Math.round(p[axis] / 6);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(p);
    }
    const other = axis === 'y' ? 'x' : 'y';
    for (const bucket of buckets.values()) {
      bucket.sort((a, b) => a[other] - b[other]);
      for (let i = 1; i < bucket.length; i += 1) {
        const a = bucket[i - 1];
        const b = bucket[i];
        segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, length: Math.hypot(b.x - a.x, b.y - a.y) });
      }
    }
  };
  join(points, 'y');
  join(points, 'x');

  return { segments, width: box.width, height: box.height };
}

export default function StackSection() {
  const scope = useRef(null);
  const gridRef = useRef(null);
  const [net, setNet] = useState({ segments: [], width: 0, height: 0 });

  // measure before paint, then follow any reflow
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const update = () => setNet(measureLinks(grid));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = scope.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('.ts-tile').forEach((tile) => tile.style.setProperty('--lit', '.5'));
      return undefined;
    }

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
        const tiles = self.selector('.ts-tile');
        const media = gsap.matchMedia();

        media.add('(prefers-reduced-motion: no-preference)', () => {
          // ---- ambient aurora: slow, never synchronised ----------------------
          self.selector('.ts-aurora > i').forEach((blob, i) => {
            gsap.to(blob, {
              xPercent: i % 2 ? -18 : 22,
              yPercent: i === 1 ? 20 : -16,
              scale: 1.18,
              duration: 13 + i * 4,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: i * 1.7,
            });
          });

          // ---- tiles arrive as a colour flood --------------------------------
          const reveal = gsap.timeline({
            scrollTrigger: { trigger: el, start: 'top 78%', once: true },
          });
          reveal.fromTo(
            tiles,
            { opacity: 0, y: 30, scale: 0.9, rotateX: -14, filter: 'grayscale(1)' },
            {
              opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'grayscale(0)',
              duration: 0.8, ease: 'power3.out',
              stagger: { each: 0.055, from: 'start' },
            },
          );
          reveal.fromTo('.ts-link', { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.03 }, '-=0.45');

          // ---- energy running between the tiles ------------------------------
          const packets = self.selector('.ts-packet');
          packets.forEach((packet, i) => {
            const length = Number(packet.dataset.length) || 1;
            gsap.set(packet, { strokeDasharray: `18 ${length}`, strokeDashoffset: length + 18 });
            gsap.to(packet, {
              strokeDashoffset: -18,
              duration: 1.5 + (length / 160),
              ease: 'power1.inOut',
              repeat: -1,
              repeatDelay: 2.4,
              delay: (i % 7) * 0.45,
            });
          });

          // ---- junctions breathe so the trace never looks static -------------
          gsap.to(self.selector('.ts-node'), {
            scale: 1.5,
            opacity: 1,
            transformOrigin: 'center',
            duration: 1.3,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: { each: 0.12, from: 'center', grid: 'auto' },
          });

          // ---- a single beam passing over the grid ---------------------------
          gsap.fromTo('.ts-beam',
            { yPercent: -120, opacity: 0 },
            { yPercent: 220, opacity: 1, duration: 4.6, ease: 'none', repeat: -1, repeatDelay: 3.4 });

          // ---- continuous signal sweep: each tile lifts to full colour -------
          const sweep = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
          sweep.to(tiles, {
            '--lit': 1,
            duration: 0.5,
            ease: 'sine.inOut',
            stagger: { each: 0.09, from: 'start' },
          }).to(tiles, {
            '--lit': 0,
            duration: 0.75,
            ease: 'sine.inOut',
            stagger: { each: 0.09, from: 'start' },
          }, 0.42);

          // only run the ambient loops while the section is actually on screen
          const trigger = ScrollTrigger.create({
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: ({ isActive }) => (isActive ? sweep.play() : sweep.pause()),
          });

          return () => { trigger.kill(); sweep.kill(); };
        });

        // ---- magnetic tilt, fine pointers only -------------------------------
        media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          const detachers = tiles.map((tile) => {
            const toRX = gsap.quickTo(tile, 'rotateX', { duration: 0.5, ease: 'power3' });
            const toRY = gsap.quickTo(tile, 'rotateY', { duration: 0.5, ease: 'power3' });
            const toY = gsap.quickTo(tile, 'y', { duration: 0.5, ease: 'power3' });

            const onMove = (event) => {
              const b = tile.getBoundingClientRect();
              const nx = ((event.clientX - b.left) / b.width) * 2 - 1;
              const ny = ((event.clientY - b.top) / b.height) * 2 - 1;
              toRY(nx * 11);
              toRX(ny * -11);
            };
            const onEnter = () => { toY(-6); gsap.to(tile, { '--lit': 1, duration: 0.35 }); };
            const onLeave = () => {
              toY(0); toRX(0); toRY(0);
              gsap.to(tile, { '--lit': 0, duration: 0.5 });
            };

            tile.addEventListener('mousemove', onMove);
            tile.addEventListener('mouseenter', onEnter);
            tile.addEventListener('mouseleave', onLeave);
            return () => {
              tile.removeEventListener('mousemove', onMove);
              tile.removeEventListener('mouseenter', onEnter);
              tile.removeEventListener('mouseleave', onLeave);
            };
          });
          return () => detachers.forEach((off) => off());
        });

        return () => media.revert();
      }, el);
    })();

    return () => { disposed = true; ctx?.revert(); };
  }, [net.segments.length]);

  return (
    <section id="stack" className="techstack" ref={scope}>
      <div className="ts-aurora" aria-hidden="true"><i /><i /><i /></div>

      <div className="section-shell">
        <SectionHeading
          eyebrow="The stack"
          description="Chosen for speed, type safety and operational calm. Every tool here has to earn its place in production and stay cheap to run."
        >
          Built with<br /><span>proven tools.</span>
        </SectionHeading>

        <div className="ts-field">
          <svg
            className="ts-links"
            viewBox={`0 0 ${net.width || 1} ${net.height || 1}`}
            width={net.width || undefined}
            height={net.height || undefined}
            aria-hidden="true"
            focusable="false"
          >
            {net.segments.map((s, i) => (
              <line key={`l${i}`} className="ts-link" x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
            ))}
            {net.segments.map((s, i) => (
              <line
                key={`p${i}`}
                className="ts-packet"
                data-length={Math.round(s.length)}
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
              />
            ))}
            {/* a junction sits at each segment midpoint, which is exactly the
                gap between two tiles, so the trace reads as a circuit */}
            {net.segments.map((s, i) => (
              <circle
                key={`n${i}`}
                className="ts-node"
                cx={(s.x1 + s.x2) / 2}
                cy={(s.y1 + s.y2) / 2}
                r="2.4"
              />
            ))}
          </svg>

          <span className="ts-beam" aria-hidden="true" />

          <ul className="ts-grid" ref={gridRef}>
            {stack.map(({ icon, role }) => (
              <li
                key={icon.slug}
                className="ts-tile"
                style={{ '--brand': `#${icon.hex}` }}
              >
                <span className="ts-mark">
                  <svg viewBox="0 0 24 24" role="img" aria-label={icon.title}>
                    <path d={icon.path} />
                  </svg>
                </span>
                <b>{icon.title}</b>
                <small>{role}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
