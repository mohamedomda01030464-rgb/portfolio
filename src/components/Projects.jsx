import { PROJECTS } from "../data";
import { ArrowUpRight, Check, GitHub, Lock } from "./Icons";
import { BoardVisual, LuminaVisual, VoleVisual } from "./ProjectVisuals";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const VISUALS = { lumina: LuminaVisual, board: BoardVisual, vole: VoleVisual };

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb parallax -left-24 top-40 h-96 w-96 bg-violet/25" style={{ "--speed": -0.06 }} />
        <div className="orb parallax -right-28 bottom-32 h-96 w-96 bg-accent/22" style={{ "--speed": 0.05 }} />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Projects"
          title={
            <>
              Selected <span className="text-gradient">projects</span>
            </>
          }
          lead="Three C++ coursework projects from Cairo University, with the parts I worked on."
        />

        <div className="mt-14 flex flex-col gap-6">
          {PROJECTS.map((project, index) => {
            const Visual = VISUALS[project.visual];
            const flipped = index % 2 === 1;
            return (
              <Reveal
                as="article"
                key={project.id}
                delay={index * 40}
                className="group overflow-hidden rounded-[32px] border border-white/[0.08] bg-panel/80 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.2] hover:shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Visual panel */}
                  <div
                    className={`pv pv--${project.visual} relative flex min-h-[360px] items-center justify-center px-5 py-12 sm:px-10 sm:py-16 lg:col-span-5 ${
                      flipped ? "lg:order-2" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2 -top-7 font-display text-[10rem] font-extrabold leading-none text-white/[0.09]"
                    >
                      {project.number}
                    </span>
                    <div className="pv__dots" aria-hidden="true" />
                    <div className="relative flex w-full items-center justify-center">
                      <Visual />
                    </div>
                  </div>

                  {/* Text */}
                  <div
                    className={`min-w-0 p-7 sm:p-10 lg:col-span-7 lg:p-11 ${
                      flipped ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-500">
                      <span className="text-accent">{project.number}</span>
                      <span aria-hidden="true" className="h-px w-4 bg-white/20" />
                      <span>{project.context}</span>
                    </p>

                    <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] text-zinc-400">{project.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[12px] font-medium text-zinc-200">
                        {project.role}
                      </span>
                    </div>

                    <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.8] text-zinc-300/85">
                      {project.description}
                    </p>

                    <div className="mt-6 rounded-r-xl border-l-2 border-accent bg-white/[0.03] py-3.5 pl-4 pr-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                        My contribution
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-zinc-200">
                        {project.contribution}
                      </p>
                    </div>

                    <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {project.facts.map((fact) => (
                        <li key={fact} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-zinc-400">
                          <Check className="mt-[5px] h-3.5 w-3.5 shrink-0 text-accent" />
                          {fact}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                      <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-lg border border-white/[0.08] px-2.5 py-1.5 font-mono text-[10.5px] text-zinc-400"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {project.repo ? (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
                        >
                          <GitHub className="h-4 w-4" />
                          {project.repoLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                          <Lock className="h-3.5 w-3.5" />
                          {project.note}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}