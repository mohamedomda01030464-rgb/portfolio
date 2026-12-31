import { useEffect, useRef } from "react";

/**
 * Fixed, scroll-reactive backdrop: a deep violet-ink gradient, three slowly
 * drifting aurora blobs with scroll parallax, and a soft glow that follows
 * the pointer on desktop. Anything with the `.parallax` class reads the
 * `--sy` custom property that is updated here while scrolling.
 */
export default function Background() {
  const glowRef = useRef(null);
  const blobRefs = useRef([]);
  const frame = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;
    const speeds = [-0.12, 0.08, -0.18];

    const update = () => {
      frame.current = null;
      const y = window.scrollY || 0;
      root.style.setProperty("--sy", String(y));

      if (!reduce) {
        blobRefs.current.forEach((el, index) => {
          if (!el) return;
          el.style.transform = `translate3d(0, ${(y * speeds[index]).toFixed(1)}px, 0)`;
        });
      }
    };

    const onScroll = () => {
      if (frame.current == null) frame.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let onMove;
    let onLeave;
    const glow = glowRef.current;
    if (glow && fine && !reduce) {
      onMove = (event) => {
        glow.classList.add("on");
        glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      };
      onLeave = () => glow.classList.remove("on");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (onMove) window.removeEventListener("pointermove", onMove);
      if (onLeave) document.removeEventListener("pointerleave", onLeave);
      if (frame.current != null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      <div className="site-bg" aria-hidden="true">
        <div className="bg-blob bg-blob--a" ref={(el) => (blobRefs.current[0] = el)}>
          <div className="bg-blob__inner" />
        </div>
        <div className="bg-blob bg-blob--b" ref={(el) => (blobRefs.current[1] = el)}>
          <div className="bg-blob__inner" />
        </div>
        <div className="bg-blob bg-blob--c" ref={(el) => (blobRefs.current[2] = el)}>
          <div className="bg-blob__inner" />
        </div>
      </div>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}