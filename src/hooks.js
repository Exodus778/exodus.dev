import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.intersectionRatio >= 0.5 ||
            entry.intersectionRect.height >= window.innerHeight * 0.5
          ) {
            observer.unobserve(entry.target);
            requestAnimationFrame(() =>
              requestAnimationFrame(() =>
                entry.target.classList.add("in-view"),
              ),
            );
          }
        }
      },
      { threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export function useHeroParallax(ref) {
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)")
        .matches
    )
      return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const clamp = (value) => Math.max(-1.2, Math.min(1.2, value));
    const animate = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      element.style.setProperty("--mx", x.toFixed(4));
      element.style.setProperty("--my", y.toFixed(4));
      frame =
        Math.abs(targetX - x) > 0.0005 || Math.abs(targetY - y) > 0.0005
          ? requestAnimationFrame(animate)
          : 0;
    };
    const onMove = (event) => {
      const bounds = element.getBoundingClientRect();
      targetX = clamp(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
      targetY = clamp(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
      if (!frame) frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;
    const scrollY = window.scrollY;
    const { style } = document.body;
    const previous = {
      position: style.position,
      top: style.top,
      left: style.left,
      right: style.right,
      width: style.width,
    };
    Object.assign(style, {
      position: "fixed",
      top: `-${scrollY}px`,
      left: "0",
      right: "0",
      width: "100%",
    });
    return () => {
      Object.assign(style, previous);
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [locked]);
}
