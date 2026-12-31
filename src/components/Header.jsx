import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data";
import { useActiveSection, useScrolled } from "../hooks";
import { ArrowUpRight } from "./Icons";

const SPY_IDS = ["top", ...NAV_LINKS.map((link) => link.id)];
const DESKTOP_LINKS = NAV_LINKS.slice(0, 4);

export default function Header() {
  const scrolled = useScrolled(12);
  const active = useActiveSection(SPY_IDS);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? "border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent via-rose to-violet font-display text-[17px] font-extrabold leading-none text-ink transition-transform duration-300 group-hover:rotate-6"
            >
              M
            </span>
            <span className="font-display text-[17px] font-bold leading-none tracking-[-0.02em] text-white">
              Mohamed Adel
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur md:flex"
          >
            {DESKTOP_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                  active === link.id
                    ? "bg-white text-ink"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-[13.5px] font-semibold text-ink transition-colors duration-200 hover:bg-accent-bright"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-100 transition-colors hover:border-white/30 md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0.5 h-[1.5px] w-5 rounded bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0.5 left-0 h-[1.5px] w-5 rounded bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          id="mobile-nav"
          className={`absolute inset-x-0 top-[76px] origin-top border-b border-white/[0.08] bg-ink/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-3 sm:px-8"
          >
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? "true" : undefined}
                className={`group flex items-baseline justify-between border-b border-white/[0.06] py-4 font-display text-[26px] font-bold tracking-[-0.02em] transition-colors last:border-b-0 ${
                  active === link.id ? "text-accent" : "text-white hover:text-accent"
                }`}
              >
                {link.label}
                <span className="font-mono text-[11px] font-normal tracking-[0.14em] text-zinc-600">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      {open ? (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-[76px] z-40 bg-black/60 backdrop-blur-[2px] md:hidden"
        />
      ) : null}
    </>
  );
}