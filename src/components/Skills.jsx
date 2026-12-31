import { SKILL_GROUPS } from "../data";
import { spotMove } from "../hooks";
import { Code, ICONS } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb parallax -right-24 top-16 h-80 w-80 bg-rose/25" style={{ "--speed": -0.05 }} />
        <div className="orb parallax -left-24 bottom-4 h-80 w-96 bg-accent/20" style={{ "--speed": 0.07 }} />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Skills"
          title={
            <>
              Tools &amp; <span className="text-gradient">knowledge</span>
            </>
          }
          lead="Grouped into three areas — every skill below is listed on my LinkedIn profile."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICONS[group.icon] || Code;
            return (
              <Reveal
                key={group.index}
                delay={index * 90}
                onMouseMove={spotMove}
                style={{ "--spot": group.tone }}
                className="spot group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-panel/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/[0.2] hover:shadow-[0_34px_70px_-34px_rgba(0,0,0,0.85)] sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 font-display text-[84px] font-extrabold leading-none text-white/[0.045] transition-colors duration-300 group-hover:text-white/[0.08]"
                >
                  {group.index}
                </span>

                <span
                  aria-hidden="true"
                  className="relative grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.1]"
                  style={{ background: `rgba(${group.tone}, 0.14)`, color: group.dot }}
                >
                  <Icon className="h-[22px] w-[22px]" />
                </span>

                <h3 className="relative mt-6 font-display text-[22px] font-bold tracking-[-0.02em] text-white">
                  {group.title}
                </h3>
                <p className="relative mt-2 text-[14px] leading-relaxed text-zinc-400">
                  {group.blurb}
                </p>

                <ul className="relative mt-6 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11.5px] leading-none text-zinc-300 transition-colors duration-200 hover:border-white/25 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto pt-7">
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-500">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: group.dot }}
                    />
                    {group.skills.length} skills
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}