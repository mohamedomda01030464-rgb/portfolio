import { PROFILE } from "../data";
import { ArrowUp } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-[17px] font-bold tracking-[-0.01em] text-white">
            Mohamed Adel
          </p>
          <p className="mt-1 text-[13px] text-zinc-500">Front-end developer · Cairo, Egypt</p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-zinc-400"
        >
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none px-4">
        <p className="whitespace-nowrap text-center font-display text-[clamp(3rem,13.2vw,11rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.16)]">
          Mohamed Adel
        </p>
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-[1200px] flex-col justify-between gap-2 border-t border-white/[0.07] px-5 py-5 font-mono text-[11px] text-zinc-600 sm:flex-row sm:items-center sm:px-8">
        <p>© {year} Mohamed Adel</p>
        <p>Built with React, Vite &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}