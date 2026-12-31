import { useEffect, useState } from "react";

/** Updates the --mx / --my CSS variables used by the .spot glow. */
export function spotMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/** True once the page has been scrolled past `threshold` pixels. */
export function useScrolled(threshold = 16) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

/** Returns the id of whichever section currently occupies the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const ratios = {};
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios[entry.target.id] = entry.isIntersecting
            ? Math.max(entry.intersectionRatio, 0.01)
            : 0;
        });
        let best = "";
        let bestRatio = 0;
        ids.forEach((id) => {
          const value = ratios[id] || 0;
          if (value > bestRatio) {
            bestRatio = value;
            best = id;
          }
        });
        if (best) setActive(best);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return active;
}