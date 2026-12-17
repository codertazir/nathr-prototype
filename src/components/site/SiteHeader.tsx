import { useEffect, useRef, useState, type ReactNode } from "react";

export const MAPS_URL = "https://maps.app.goo.gl/h8Dg6nfoZYkFLxpV8";

type Lang = "ar" | "en";

/** Bilingual Nathr wordmark shared by every page header. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${light ? "text-primary-foreground" : "text-primary"}`} dir="ltr">
      <span className="font-arabic text-3xl font-bold">نَثر</span>
      <span className="font-display -mt-1 text-xs font-semibold tracking-[0.2em]">NATHR</span>
    </span>
  );
}

/** Three lines that fold into an X; tinted with the brand red instead of the default blue hover. */
export function MenuToggle({ open, onToggle, label, light = false }: { open: boolean; onToggle: () => void; label: string; light?: boolean }) {
  const bar = "absolute inset-x-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out";
  return (
    <button type="button" aria-label={label} aria-expanded={open} onClick={onToggle} className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden ${light ? "text-primary-foreground hover:bg-primary-foreground/10 active:bg-primary-foreground/20" : "text-primary hover:bg-primary/10 active:bg-primary/15"}`}>
      <span className="relative block h-4 w-5" aria-hidden>
        <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
        <span className={`${bar} top-1/2 -translate-y-1/2 ${open ? "scale-x-0 opacity-0" : ""}`} />
        <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-full -translate-y-full"}`} />
      </span>
    </button>
  );
}

/** Floating card that drops under the header on phones; ends with the directions pill. */
export function MobileMenu({ label, directions, children }: { label: string; directions: string; children: ReactNode }) {
  return (
    <nav aria-label={label} className="animate-menu-in absolute inset-x-4 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-primary/10 bg-background p-3 text-foreground shadow-xl md:hidden">
      {children}
      <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">{directions}</a>
    </nav>
  );
}

export const mobileLink = (active: boolean) => `rounded-xl px-4 py-3 transition-colors hover:bg-primary/5 ${active ? "bg-primary/10 font-medium text-primary" : ""}`;

/** Fades the page out, swaps the language, then fades back in. Skipped for reduced motion. */
export function useLanguageSwitch(apply: (next: Lang) => void) {
  const [fading, setFading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const switchTo = (next: Lang) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(next); return; }
    setFading(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { apply(next); setFading(false); }, 220);
  };
  return { fading, switchTo };
}
