import { PROFILE } from "../data";
import { ArrowUpRight, GitHub, LinkedIn, Lock, Mail, MapPin, Send } from "./Icons";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useToast } from "./Toast";

const INPUT =
  "mt-2 w-full rounded-xl border border-white/[0.1] bg-ink px-4 py-3.5 text-[15px] text-zinc-100 placeholder:text-zinc-600 outline-none transition focus:border-accent/70 focus:ring-4 focus:ring-accent/15";

function Field({ id, label, optional, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-baseline gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-400"
      >
        {label}
        {optional ? (
          <span className="normal-case tracking-normal text-zinc-600">(optional)</span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export default function Contact() {
  const notify = useToast();

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject =
      String(data.get("subject") || "").trim() || `Portfolio inquiry from ${name}`;
    const message = String(data.get("message") || "").trim();
    const body = `${message}\n\n— ${name}\n${email}`;

    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    notify("Opening your email app…");
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb parallax -left-24 top-20 h-96 w-96 bg-accent/25" style={{ "--speed": -0.07 }} />
        <div className="orb parallax -right-24 bottom-0 h-96 w-96 bg-violet/30" style={{ "--speed": 0.06 }} />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left — details */}
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading
            index="05"
            label="Contact"
            title={
              <>
                Let&apos;s <span className="text-gradient">talk</span>.
              </>
            }
            lead="For internships, freelance work or collaboration, send an email or fill in the form. I will get back to you as soon as I can."
          />

          <Reveal delay={120} className="mt-9">
            <div className="rounded-2xl border border-white/[0.08] bg-panel/70 p-4 backdrop-blur-xl sm:p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="min-w-0 break-all font-display text-[clamp(1.05rem,2vw,1.3rem)] font-bold tracking-[-0.01em] text-white transition-colors hover:text-accent"
                >
                  {PROFILE.email}
                </a>
                <CopyButton value={PROFILE.email} label="email address" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={180} className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-panel/70 p-4 backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-accent"
              >
                <MapPin className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                  Location
                </p>
                <p className="mt-0.5 truncate text-[13.5px] font-medium text-zinc-100">
                  {PROFILE.location}
                </p>
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-panel/70 p-4 backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-accent"
              >
                <Mail className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                  Availability
                </p>
                <p className="mt-0.5 truncate text-[13.5px] font-medium text-zinc-100">
                  On-site · Hybrid · Remote
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Reveal delay={220}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-panel/70 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-accent/45 hover:bg-accent/[0.06]"
              >
                <LinkedIn className="h-[18px] w-[18px] shrink-0 text-zinc-400 transition-colors group-hover:text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-white">LinkedIn</span>
                  <span className="block truncate font-mono text-[10px] text-zinc-500">
                    /in/mohamed-adel-85b051388
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-accent" />
              </a>
            </Reveal>
            <Reveal delay={280}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-panel/70 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-accent/45 hover:bg-accent/[0.06]"
              >
                <GitHub className="h-[18px] w-[18px] shrink-0 text-zinc-400 transition-colors group-hover:text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-semibold text-white">GitHub</span>
                  <span className="block truncate font-mono text-[10px] text-zinc-500">
                    @mohamedomda01030464-rgb
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-accent" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Right — form */}
        <Reveal delay={160} className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-panel/80 p-6 backdrop-blur-xl sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
            />

            <p className="font-mono text-[11px] tracking-wide text-zinc-500">
              <span className="text-accent">$</span> ./send-message
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field id="cf-name" label="Name">
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  placeholder="Your name"
                  className={INPUT}
                />
              </Field>
              <Field id="cf-email" label="Email">
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={INPUT}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field id="cf-subject" label="Subject" optional>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  className={INPUT}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field id="cf-message" label="Message">
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Tell me a little about your project or question."
                  className={`${INPUT} resize-y`}
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 text-sm font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(255,106,61,0.85)] transition-all duration-200 hover:bg-accent-bright hover:shadow-[0_22px_46px_-16px_rgba(255,106,61,0.95)]"
            >
              Send message
              <Send className="h-4 w-4" />
            </button>

            <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-zinc-500">
              <Lock className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent" />
              This form opens your email app with the message ready to send. Nothing is
              sent or stored from this page.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}