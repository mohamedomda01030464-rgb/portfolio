import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "./Icons";
import { useToast } from "./Toast";

function legacyCopy(text) {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export default function CopyButton({ value, label = "value", className = "" }) {
  const notify = useToast();
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleCopy() {
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {
        ok = legacyCopy(value);
      }
    } else {
      ok = legacyCopy(value);
    }

    if (ok) {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
      notify("Copied to clipboard");
    } else {
      notify("Couldn't copy automatically — please copy it manually");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
        copied
          ? "border-accent/50 bg-accent/10 text-accent"
          : "border-white/[0.09] bg-white/[0.03] text-zinc-400 hover:border-white/[0.25] hover:text-zinc-100"
      } ${className}`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}