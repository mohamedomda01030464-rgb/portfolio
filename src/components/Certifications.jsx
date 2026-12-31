import { CERTIFICATIONS } from "../data";
import { Award, Code, Shield } from "./Icons";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = { shield: Shield, code: Code, award: Award };

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb parallax -right-24 top-24 h-80 w-80 bg-cyan/20" style={{ "--speed": -0.06 }} />
        <div className="orb parallax -left-28 bottom-16 h-96 w-96 bg-rose/22" style={{ "--speed": 0.05 }} />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Certifications"
          title={
            <>
              Certifications &amp; <span className="text-gradient">training</span>
            </>
          }
          lead="Three completed programs, 138 hours of training in total."
        />

        <div className="mt-14 border-t border-white/[0.08]">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = ICONS[cert.icon] || Award;
            return (
              <Reveal
                as="article"
                key={cert.title}
                delay={index * 70}
                className="grid gap-6 border-b border-white/[0.08] py-9 lg:grid-cols-12 lg:gap-8"
              >
                {/* issuer + date */}
                <div className="min-w-0 lg:col-span-3">
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/[0.1] bg-white/[0.035] text-accent"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[18px] font-bold leading-tight tracking-[-0.01em] text-white">
                        {cert.issuer}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                        {cert.date}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{cert.hours}</p>
                    </div>
                  </div>
                </div>

                {/* title + description */}
                <div className="min-w-0 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-[21px] font-bold leading-tight tracking-[-0.015em] text-white">
                      {cert.title}
                    </h3>
                    {cert.badge ? (
                      <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink">
                        {cert.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 max-w-[64ch] text-[14.5px] leading-[1.8] text-zinc-400">
                    {cert.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills covered">
                    {cert.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[10.5px] text-zinc-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* credential / grade */}
                <div className="min-w-0 lg:col-span-3 lg:flex lg:justify-end">
                  {cert.credentialId ? (
                    <div className="flex h-fit max-w-full items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-panel/70 p-2 pl-3.5 backdrop-blur-xl">
                      <div className="min-w-0">
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                          Credential ID
                        </p>
                        <p className="mt-0.5 break-all font-mono text-[11px] leading-relaxed text-zinc-200">
                          {cert.credentialId}
                        </p>
                      </div>
                      <CopyButton value={cert.credentialId} label={`${cert.title} credential ID`} />
                    </div>
                  ) : (
                    <span className="inline-flex h-fit items-center gap-2 rounded-2xl border border-accent/30 bg-accent/[0.08] px-4 py-3 text-[13px] font-semibold text-accent">
                      <Award className="h-4 w-4" />
                      {cert.grade}
                    </span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}