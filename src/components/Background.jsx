/**
 * Static backdrop: pre-layered CSS gradients (no blur filters, no scroll JS).
 * Everything in .site-bg is painted once, so scrolling never re-renders it.
 */
export default function Background() {
  return (
    <>
      <div className="site-bg" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}