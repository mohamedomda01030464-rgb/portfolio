import { Sparkles } from "./Icons";

const FRAME =
  "relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0c0d13] font-mono shadow-[0_45px_90px_-30px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out group-hover:-translate-y-2";

function WindowBar({ title }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-white/[0.08] bg-white/[0.03] px-4 py-3">
      <span className="flex gap-1.5" aria-hidden="true">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </span>
      <span className="truncate text-[10.5px] text-zinc-400">{title}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lumina Studio                                                       */
/* ------------------------------------------------------------------ */
const FILTERS = ["Blur", "Infrared", "Resize", "Frame", "Skew", "Edges"];

export function LuminaVisual() {
  return (
    <div className={FRAME} aria-hidden="true">
      <WindowBar title="Lumina Studio — Image Processing System" />

      <div className="grid grid-cols-2 gap-2.5 p-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.1]">
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-white/[0.16] bg-ink/70 px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white">
            Before
          </span>
          <div className="lum-img lum-img--before" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.1]">
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-accent/40 bg-ink/70 px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-accent">
            After
          </span>
          <div className="lum-img lum-img--after" />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 px-4 pb-3.5 text-[9.5px] text-zinc-400">
        {FILTERS.map((filter) => (
          <span
            key={filter}
            className={
              filter === "Infrared"
                ? "rounded-md bg-accent px-2 py-1 font-medium text-ink"
                : "rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-1"
            }
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-3 text-[9.5px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          18 filters
        </span>
        <span>Qt 6 · C++17</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Board Games Framework                                               */
/* ------------------------------------------------------------------ */
const XO_CELLS = [
  { mark: "X", win: true },
  { mark: "O" },
  { mark: "X" },
  { mark: "O" },
  { mark: "X", win: true },
  { mark: "O" },
  { mark: "O" },
  { mark: "" },
  { mark: "X", win: true },
];

const GAME_MODES = ["Classic XO", "Misere", "Infinity", "Diamond", "Pyramid", "4×4", "Numerical"];

function cellClass(cell) {
  if (!cell.mark) return "border-white/[0.08] bg-white/[0.025] text-transparent";
  if (cell.win) {
    return "border-accent/70 bg-accent/[0.16] text-accent shadow-[0_0_22px_-5px_rgba(255,106,61,0.65)]";
  }
  if (cell.mark === "O") return "border-white/[0.08] bg-white/[0.025] text-rose";
  return "border-white/[0.08] bg-white/[0.025] text-white";
}

export function BoardVisual() {
  return (
    <div className={FRAME} aria-hidden="true">
      <WindowBar title="Board Games Framework — Classic XO" />

      <div className="grid grid-cols-[1.08fr_0.92fr] items-center gap-4 p-4">
        <div className="grid grid-cols-3 gap-1.5">
          {XO_CELLS.map((cell, index) => (
            <span
              key={index}
              className={`grid aspect-square place-items-center rounded-xl border text-xl font-bold leading-none ${cellClass(
                cell
              )}`}
            >
              {cell.mark || "."}
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-2.5">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/35 bg-accent/[0.1] px-2.5 py-1 text-[9px] text-accent">
            <Sparkles className="h-3 w-3" />
            Smart AI
          </span>

          <ul className="flex flex-wrap gap-1 text-[8.5px] text-zinc-500">
            {GAME_MODES.map((mode, index) => (
              <li
                key={mode}
                className={
                  index === 0
                    ? "rounded-md border border-accent/45 bg-accent/[0.12] px-1.5 py-1 text-accent"
                    : "rounded-md border border-white/[0.08] bg-white/[0.02] px-1.5 py-1"
                }
              >
                {mode}
              </li>
            ))}
          </ul>

          <span className="text-[9.5px] text-zinc-400">
            $ engine.run();<i className="mock-cursor ml-1 align-[-1px]" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vole Machine                                                        */
/* ------------------------------------------------------------------ */
const REGISTERS = [
  ["R0", "48"],
  ["R1", "69"],
  ["R2", "00"],
  ["R3", "00"],
  ["PC", "06"],
  ["IR", "C000"],
];

const MEMORY = [
  ["00", "2048"],
  ["01", "30FF"],
  ["02", "2169"],
  ["03", "31FF"],
  ["04", "C000"],
];

const CPU_BUTTONS = ["RUN", "STEP", "LOAD", "HALT", "CLEAR"];

export function VoleVisual() {
  return (
    <div className={FRAME} aria-hidden="true">
      <WindowBar title="Vole Machine — Simulator" />

      <div className="grid grid-cols-[0.95fr_1.05fr] gap-3 p-4">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[8px] uppercase tracking-[0.16em] text-zinc-500">Registers · hex</p>
          <div className="grid grid-cols-2 gap-1.5 text-[9.5px]">
            {REGISTERS.map(([name, value]) => {
              const hot = name === "PC" || name === "IR";
              return (
                <span
                  key={name}
                  className={`flex items-center justify-between gap-1 rounded-lg border px-2 py-1.5 ${
                    hot ? "border-accent/45 bg-accent/[0.1]" : "border-white/[0.08] bg-white/[0.025]"
                  }`}
                >
                  <i className={hot ? "not-italic text-accent" : "not-italic text-zinc-500"}>{name}</i>
                  <b className={hot ? "font-medium text-accent" : "font-medium text-zinc-200"}>{value}</b>
                </span>
              );
            })}
          </div>

          <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-zinc-500">Memory</p>
          <div className="flex flex-col gap-1 text-[9.5px]">
            {MEMORY.map(([address, value]) => {
              const current = address === "04";
              return (
                <span
                  key={address}
                  className={`flex items-center justify-between rounded-lg border px-2 py-1.5 ${
                    current ? "border-emerald-400/40 bg-emerald-400/[0.08]" : "border-white/[0.08] bg-white/[0.025]"
                  }`}
                >
                  <i className="not-italic text-zinc-500">{address}</i>
                  <b className={current ? "font-medium text-emerald-300" : "font-medium text-zinc-300"}>{value}</b>
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-1 flex-col justify-between gap-3 rounded-xl border border-emerald-400/25 bg-[#04130d] p-3 shadow-[inset_0_0_30px_rgba(52,211,153,0.09)]">
            <span className="flex items-center justify-between text-[8px] uppercase tracking-[0.16em] text-emerald-300/60">
              Screen <span>FF</span>
            </span>
            <span className="text-[26px] font-medium leading-none text-emerald-300 [text-shadow:0_0_16px_rgba(52,211,153,0.5)]">
              Hi
              <i className="mock-cursor mock-cursor--emerald ml-1 inline-block align-middle" />
            </span>
            <span className="text-[8px] tracking-[0.1em] text-emerald-300/45">Halted normally</span>
          </div>

          <div className="flex flex-wrap gap-1 text-[8.5px] text-zinc-400">
            {CPU_BUTTONS.map((label, index) => (
              <span
                key={label}
                className={
                  index === 0
                    ? "rounded-md border border-transparent bg-accent px-1.5 py-1 font-medium text-ink"
                    : "rounded-md border border-white/[0.08] bg-white/[0.025] px-1.5 py-1"
                }
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}