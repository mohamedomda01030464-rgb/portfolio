import { ABOUT_PARAGRAPHS, DETAILS, STATS } from "../data";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { spotMove } from "../hooks";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb parallax -left-28 top-24 h-80 w-80 bg-accent/25" style={{ "--speed": -0.08 }} />
        <div className="orb parallax -right-24 bottom-10 h-96 w-96 bg-violet/30" style={{ "--speed": 0.05 }} />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              CS student at <span className="text-gradient">Cairo University</span>.
            </>
          }
          lead="I study computer science and spend most of my time on front-end development and web application security."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* paragraphs + quick details */}
          <div className="min-w-0 lg:col-span-7">
            <div className="space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <Reveal key={index} delay={index * 80}>
                  <p className="max-w-[62ch] text-[16px] leading-[1.85] text-zinc-300/90">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={160}>
              <dl className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
                {DETAILS.map((detail) => (
                  <div key={detail.label} className="min-w-0 bg-ink p-5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                      {detail.label}
                    </dt>
                    <dd className="mt-2 text-[15px] font-medium leading-snug text-zinc-100">
                      {detail.value}
                      {detail.sub ? (
                        <span className="mt-1 block text-[13px] font-normal text-zinc-500">
                          {detail.sub}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ))}

                <div className="min-w-0 bg-ink p-5">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                    Next up
                  </dt>
                  <dd className="mt-2 text-[15px] font-medium leading-snug text-zinc-100">
                    Back-end development
                    <span className="mt-1 block text-[13px] font-normal text-zinc-500">
                      Connecting the front-end to server and database
                    </span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* stat cards */}
          <div className="min-w-0 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  delay={index * 70}
                  className="spot rounded-2xl border border-white/[0.08] bg-panel/70 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-accent/40 sm:p-6"
                  onMouseMove={spotMove}
                >
                  <p className="font-display text-[2.4rem] font-bold leading-none tracking-[-0.03em] text-gradient">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[13px] leading-snug text-zinc-400">{stat.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal
              delay={200}
              className="spot mt-3 flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-panel/70 p-5 backdrop-blur-xl sm:p-6"
              onMouseMove={spotMove}
            >
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"
              >
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[17px] font-bold text-white">Coursework projects</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">
                  A desktop image editor, a C++ game framework and a CPU simulator — all
                  built for coursework at Cairo University.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}