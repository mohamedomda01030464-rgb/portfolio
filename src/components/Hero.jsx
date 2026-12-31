import { PROFILE, STATS } from "../data";
import { ArrowDown, GitHub, LinkedIn, Mail, Shield, Sparkles } from "./Icons";
import Reveal from "./Reveal";

const SOCIALS = [
  { href: PROFILE.github, label: "GitHub profile", Icon: GitHub, external: true },
  { href: PROFILE.linkedin, label: "LinkedIn profile", Icon: LinkedIn, external: true },
  { href: `mailto:${PROFILE.email}`, label: "Send an email", Icon: Mail, external: false },
];

const BADGE_TEXT = "OPEN TO WORK • FRONT-END • SECURITY • ";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* local background layers (site blobs live in <Background />) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="orb parallax -left-24 top-24 h-72 w-72 bg-accent/40" style={{ "--speed": -0.09 }} />
        <div className="orb parallax right-10 top-1/2 h-80 w-80 bg-violet/40" style={{ "--speed": 0.07 }} />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-36">
        {/* copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.035] py-1.5 pl-2.5 pr-4 font-mono text-[11px] tracking-wide text-zinc-200 backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for internships &amp; freelance work
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-7 font-display text-[clamp(3.7rem,9.4vw,7.4rem)] font-extrabold leading-[0.86] tracking-[-0.05em] text-white">
              <span className="block">Mohamed</span>
              <span className="block">
                <span className="text-gradient">Adel</span>
                <span className="text-accent">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[17px] font-medium text-zinc-200 sm:text-xl">
              <span>Front-end developer</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-zinc-400">web application security enthusiast</span>
            </p>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.8] text-zinc-400">
              Computer Science student at Cairo University. I build responsive interfaces
              with HTML, CSS and JavaScript, and I have practical training in web
              application penetration testing.
            </p>
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_18px_40px_-16px_rgba(255,106,61,0.8)] transition-all duration-300 hover:bg-accent-bright hover:shadow-[0_22px_46px_-14px_rgba(255,106,61,0.9)]"
              >
                View projects
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.07]"
              >
                Contact me
              </a>
              <div className="ml-1 flex items-center gap-2">
                {SOCIALS.map(({ href, label, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.1] text-zinc-300 transition-all duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ID card */}
        <div className="lg:col-span-5">
          <Reveal delay={200} className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px]">
            <div
              aria-hidden="true"
              className="absolute -inset-7 rounded-[48px] bg-gradient-to-br from-accent/35 via-rose/20 to-violet/35 blur-3xl"
            />

            <figure className="relative rotate-[1.5deg] rounded-[30px] bg-white p-2.5 text-zinc-950 shadow-[0_50px_100px_-36px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-[22px] bg-white">
                <img
                  src={`${import.meta.env.BASE_URL}profile.png`}
                  alt="Portrait of Mohamed Adel"
                  width="800"
                  height="800"
                  fetchPriority="high"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="px-3 pb-2 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[23px] font-bold leading-none tracking-[-0.02em] text-zinc-950">
                      Mohamed Adel
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Front-end · Security · Cairo
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-rose text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3">
                  <span className="flex items-center gap-2 text-[11.5px] font-semibold text-zinc-900">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    Open to work
                  </span>
                  <span className="font-mono text-[10.5px] text-zinc-500">2025 — 2029</span>
                </div>
              </div>
            </figure>

            {/* eWPT chip */}
            <div className="floaty absolute -right-2 top-9 flex items-center gap-2.5 rounded-2xl border border-white/[0.12] bg-ink/85 py-2.5 pl-2.5 pr-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:-right-6">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"
              >
                <Shield className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[13px] font-semibold leading-tight text-white">
                  eWPT
                </span>
                <span className="block font-mono text-[10px] text-zinc-400">
                  Hunters 404 · 2026
                </span>
              </span>
            </div>

            {/* rotating badge */}
            <div className="floaty-late absolute -bottom-7 -left-3 grid h-[118px] w-[118px] place-items-center rounded-full border border-white/[0.12] bg-ink/90 shadow-2xl shadow-black/60 backdrop-blur-xl sm:-left-8">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full p-1.5" aria-hidden="true">
                <defs>
                  <path
                    id="hero-badge-path"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="rgba(255,255,255,0.72)"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.5"
                >
                  <textPath href="#hero-badge-path">{BADGE_TEXT}</textPath>
                </text>
              </svg>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink" aria-hidden="true">
                <Sparkles className="h-[18px] w-[18px]" />
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* scroll cue */}
      <div className="relative -mt-4 hidden justify-center lg:flex">
        <a
          href="#about"
          className="group flex flex-col items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 transition-colors hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-[22px] justify-center rounded-full border border-white/25 pt-1.5 transition-colors group-hover:border-accent/70"
          >
            <span className="scroll-cue h-2 w-[3px] rounded-full bg-accent" />
          </span>
          scroll
        </a>
      </div>

      {/* stats strip */}
      <div className="relative border-t border-white/[0.07] bg-white/[0.015]">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-6 sm:py-7 ${index % 2 === 1 ? "border-l border-white/[0.07] pl-5 sm:pl-7" : ""} ${
                index > 0 ? "md:border-l md:border-white/[0.07] md:pl-7" : ""
              } ${index >= 2 ? "border-t border-white/[0.07] md:border-t-0" : ""}`}
            >
              <p className="font-display text-[2rem] font-bold leading-none tracking-[-0.02em] text-white sm:text-[2.3rem]">
                {stat.value}
              </p>
              <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}