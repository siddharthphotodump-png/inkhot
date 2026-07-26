"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type CSSProperties,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type Transition,
} from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------------------------- Cursor --------------------------------- */

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest("a, button, [data-hover], input, select, textarea"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [dotX, dotY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden mix-blend-difference md:block">
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 2.4 : 1 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border border-white/70"
      />
    </div>
  );
}

/* --------------------------------- Magnetic -------------------------------- */

export function Magnetic({
  children,
  strength = 0.32,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16 });
  const sy = useSpring(y, { stiffness: 200, damping: 16 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={className}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------- Marquee --------------------------------- */

export function Marquee({
  children,
  duration = 26,
  reverse = false,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="flex w-max items-center"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export function MarqueeStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className ?? "mx-6 h-4 w-4 shrink-0"}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0c.7 6.5 5 10.9 12 12-7 1.1-11.3 5.5-12 12-.7-6.5-5-10.9-12-12C7 10.9 11.3 6.5 12 0z" />
    </svg>
  );
}

/* ----------------------------- Reveal (mask) ------------------------------- */

export function Reveal({
  children,
  delay = 0,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}) {
  const transition: Transition = { duration: 1, ease: EASE, delay };
  return (
    <span className={`block overflow-hidden ${className ?? ""}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "112%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once, margin: "-8% 0px" }}
        transition={transition}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------- Section head ------------------------------ */

export function SectionHead({
  index,
  label,
  lines,
  className,
}: {
  index: string;
  label: string;
  lines: ReactNode[];
  className?: string;
}) {
  return (
    <div className={className}>
      <FadeIn className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-smoke">
        <span className="text-bone">( {index} )</span>
        <span className="h-px w-10 bg-smoke/50" />
        <span>{label}</span>
      </FadeIn>
      <h2 className="font-display text-[13vw] uppercase leading-[0.86] tracking-tight sm:text-[9vw] lg:text-[6.5vw]">
        {lines.map((l, i) => (
          <Reveal key={i} delay={i * 0.08}>
            {l}
          </Reveal>
        ))}
      </h2>
    </div>
  );
}

/* -------------------------------- Spin badge ------------------------------- */

export function SpinBadge({ className }: { className?: string }) {
  return (
    <div className={`relative ${className ?? ""}`} data-hover>
      <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
        <defs>
          <path
            id="badge-circle"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-bone text-[10.5px] uppercase tracking-[0.34em]">
          <textPath href="#badge-circle">
            InkHot Tattoos · Body Art · Piercing ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M12 0c.7 6.5 5 10.9 12 12-7 1.1-11.3 5.5-12 12-.7-6.5-5-10.9-12-12C7 10.9 11.3 6.5 12 0z" />
        </svg>
      </span>
    </div>
  );
}
