import { useEffect, useRef, type ReactNode, type ElementType } from "react";

export function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: { children: ReactNode; delay?: number; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>{children}</Tag>;
}

export function Waves({ className = "" }: { className?: string }) {
  const path = "M0 60 C 150 10, 300 110, 450 60 S 750 10, 900 60 S 1200 110, 1350 60 S 1650 10, 1800 60 V 120 H 0 Z";
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      <svg className="animate-wave-slow block h-full w-[200%]" viewBox="0 0 1800 120" preserveAspectRatio="none">
        <path d={path} className="fill-sea/40" />
      </svg>
      <svg className="animate-wave absolute inset-0 block h-full w-[200%]" viewBox="0 0 1800 120" preserveAspectRatio="none" style={{ transform: "translateY(18px)" }}>
        <path d={path} className="fill-sea" />
      </svg>
    </div>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
      <path d="M24 44V18" />
      <path d="M24 30c-6 0-10-4-11-9 5 0 10 3 11 9Z" />
      <path d="M24 26c6 0 10-4 11-9-5 0-10 3-11 9Z" />
      <circle cx="24" cy="11" r="4" /><circle cx="17" cy="9" r="2.2" /><circle cx="31" cy="9" r="2.2" />
    </svg>
  );
}
