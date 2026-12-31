const ITEMS = [
  "Front-End Development",
  "Web Application Security",
  "HTML · CSS · JavaScript",
  "C++ · Qt 6",
  "Penetration Testing",
  "Problem Solving",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent"
      />
      <div className="marquee flex w-max items-center gap-7">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, index) => (
          <span key={index} className="flex items-center gap-7">
            <span
              className={`font-display text-[15px] font-semibold uppercase tracking-[0.08em] sm:text-[17px] ${
                index % 2 === 1
                  ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.42)]"
                  : "text-zinc-200"
              }`}
            >
              {item}
            </span>
            <span className="text-[11px] text-accent" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}