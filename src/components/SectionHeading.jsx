import Reveal from "./Reveal";

export default function SectionHeading({ index, label, title, lead }) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-7 bg-white/20" />
          {label}
        </p>
      </Reveal>
      <Reveal delay={70}>
        <h2 className="mt-5 text-balance font-display text-[clamp(2.1rem,4.7vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="bar-grow mt-6 block h-[3px] w-16 rounded-full bg-gradient-to-r from-accent via-rose to-violet"
        />
      </Reveal>
      {lead ? (
        <Reveal delay={130}>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-zinc-400">{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}