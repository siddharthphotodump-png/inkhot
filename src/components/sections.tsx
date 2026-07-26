"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ARTISTS, IMG, SERVICES, STATS, TESTIMONIALS } from "@/lib/data";
import { goTo } from "@/lib/lenis";
import { EASE, FadeIn, Reveal, SectionHead } from "./ui";

/* ------------------------------- Count-up stat ------------------------------ */

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !shown) {
          setShown(true);
          const start = performance.now();
          const dur = 1600;
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(value * eased).toLocaleString();
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, shown]);

  return (
    <div className="border-t border-bone/15 pt-5">
      <p className="font-display text-4xl leading-none tracking-tight sm:text-5xl">
        <span ref={ref} className="tabular-nums">
          0
        </span>
        <span className="text-smoke">{suffix}</span>
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-smoke">{label}</p>
    </div>
  );
}

/* ---------------------------------- About ---------------------------------- */

export function About() {
  const wrap = useRef<HTMLElement>(null);
  const imgA = useRef<HTMLDivElement>(null);
  const imgB = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgA.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        imgB.current,
        { yPercent: 14 },
        {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="studio" ref={wrap} className="relative border-t border-bone/10 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <SectionHead
            index="01"
            label="The Studio"
            lines={[
              <>Ink is a</>,
              <>
                <span className="font-editorial lowercase italic text-ash">permanent</span>{" "}
                decision
              </>,
            ]}
          />
            <FadeIn delay={0.2} className="mt-10 max-w-lg">
            <p className="text-base leading-relaxed text-ash">
              InkHot Tattoos is South India&apos;s go-to studio, tucked on
              Mahalingapuram Main Road in Nungambakkam, Chennai. One rule:
              nothing off the shelf. Every piece is drawn for one body, then
              retired, created in a spotless, hygienic space with single-use,
              sealed equipment opened in front of you.
            </p>
            <p className="mt-5 text-base leading-relaxed text-ash">
              Piercing is curated, not catalogued. Sana maps your anatomy the
              way a stylist fits a garment, with symmetry, flow, jewelry weight. And
              with Get Inked Now, Pay Later, budget never limits the vision.
            </p>
          </FadeIn>
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div ref={imgA} className="mt-12 will-change-transform">
              <div className="group overflow-hidden border border-bone/10">
                <img
                  src={IMG.studioDim}
                  alt="Artist working in the dim studio"
                  className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-smoke">
                Room 01 - Blackwork
              </p>
            </div>
            <div ref={imgB} className="will-change-transform">
              <div className="group overflow-hidden border border-bone/10">
                <img
                  src={IMG.ear}
                  alt="Curated ear piercings"
                  className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-smoke">
                Piercing bar - Titanium only
              </p>
            </div>
          </div>
          <div className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 font-editorial text-[7rem] italic leading-none text-bone/[0.06] xl:block">
            chennai
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Services -------------------------------- */

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 26 });
  const sy = useSpring(y, { stiffness: 240, damping: 26 });

  return (
    <section id="services" className="relative border-t border-bone/10 bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="02"
            label="Disciplines"
            lines={[<>What we</>, <><span className="text-stroke">practice</span></>]}
          />
          <FadeIn className="max-w-xs pb-2">
            <p className="text-sm leading-relaxed text-smoke">
              Six disciplines, one standard. Hover a discipline to preview the
              work.
            </p>
          </FadeIn>
        </div>

        <div
          className="relative mt-16"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
        >
          {/* floating preview */}
          <motion.div
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden w-64 -translate-x-1/2 -translate-y-1/2 lg:block"
          >
            <AnimatePresence>
              {active !== null && (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden border border-bone/15"
                >
                  <img
                    src={SERVICES[active].image}
                    alt={SERVICES[active].title}
                    className="aspect-[4/5] w-full object-cover grayscale contrast-125"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <ul>
            {SERVICES.map((s, i) => (
              <li key={s.index}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => goTo("booking")}
                  data-hover
                  className="group grid w-full grid-cols-[auto_1fr] items-center gap-4 border-t border-bone/12 py-7 text-left transition-colors duration-500 last:border-b hover:bg-bone/[0.03] sm:grid-cols-[3rem_1fr_auto_2rem] sm:gap-8"
                >
                  <span className="text-xs text-smoke tabular-nums">{s.index}</span>
                  <span>
                    <span className="block font-display text-3xl uppercase leading-none tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl">
                      {s.title}
                    </span>
                    <span className="mt-2 block max-w-md text-xs leading-relaxed text-smoke sm:text-sm">
                      {s.blurb}
                    </span>
                  </span>
                  <span className="hidden text-[10px] uppercase tracking-[0.22em] text-smoke sm:block">
                    {s.meta}
                  </span>
                  <ArrowRight
                    size={18}
                    className="hidden justify-self-end text-smoke transition-all duration-500 group-hover:translate-x-1 group-hover:text-bone sm:block"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Artists -------------------------------- */

export function Artists() {
  return (
    <section id="artists" className="border-t border-bone/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="03"
            label="Residents"
            lines={[<>The</>, <><span className="font-editorial lowercase italic">hands</span> behind it</>]}
          />
          <FadeIn className="max-w-xs pb-2">
            <p className="text-sm leading-relaxed text-smoke">
              Four residents, four languages of ink. Guest spots announced on
              the drop list.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {ARTISTS.map((a, i) => (
            <FadeIn
              key={a.name}
              delay={i * 0.08}
              className={i % 2 === 1 ? "lg:mt-16" : ""}
            >
              <div className="group" data-hover>
                <div className="relative overflow-hidden border border-bone/10">
                  <img
                    src={a.image}
                    alt={a.name}
                    className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-all duration-[1.2s] ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 px-4 py-3 backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0">
                    <span className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-ash">
                      {a.handle}
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-ash backdrop-blur-sm">
                    {a.years}
                  </span>
                </div>
                <p className="mt-4 font-display text-xl uppercase leading-none tracking-tight">
                  {a.name}
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-smoke">
                  {a.role}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Process --------------------------------- */

const STEPS = [
  {
    n: "01",
    t: "Consult",
    d: "A free 20-minute call or studio sit-down. Placement, scale, references, budget - no pressure, no deposit yet.",
  },
  {
    n: "02",
    t: "Design",
    d: "Your artist draws a one-of-one piece. One revision round included; the design is retired after your session.",
  },
  {
    n: "03",
    t: "Session",
    d: "Private room, curated sound, breaks on your terms. Single-use setup opened in front of you, always.",
  },
  {
    n: "04",
    t: "Heal",
    d: "Clinical aftercare protocol, house balm included, and a free 6-week check-in to photograph the healed piece.",
  },
];

export function Process() {
  return (
    <section className="border-t border-bone/10 bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <SectionHead
          index="04"
          label="Protocol"
          lines={[<>From idea</>, <>to <span className="text-stroke">healed</span></>]}
          className="max-w-2xl"
        />
        <div className="mt-16 grid gap-x-8 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.06}>
              <div className="group flex gap-6 border-t border-bone/12 py-8 sm:gap-10">
                <span className="font-display text-5xl leading-none text-bone/20 transition-colors duration-500 group-hover:text-bone sm:text-6xl">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-tight">{s.t}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-smoke">{s.d}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Testimonials ------------------------------- */

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % TESTIMONIALS.length);
  const prev = () => setI((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const id = window.setInterval(next, 6000);
    return () => window.clearInterval(id);
  }, []);

  const t = TESTIMONIALS[i];

  return (
    <section className="relative overflow-hidden border-t border-bone/10 py-24 sm:py-32">
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 font-editorial text-[18rem] italic leading-none text-bone/[0.05]">
        “
      </span>
      <div className="mx-auto max-w-4xl px-6 text-center">
        <FadeIn className="text-[10px] uppercase tracking-[0.32em] text-smoke">
          Word of mouth
        </FadeIn>
        <div className="relative mt-8 min-h-[180px] sm:min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="font-editorial text-2xl italic leading-snug text-bone sm:text-4xl">
                {t.quote}
              </p>
              <footer className="mt-8 text-[11px] uppercase tracking-[0.26em] text-smoke">
                {t.name} - {t.piece}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            data-hover
            className="flex h-10 w-10 items-center justify-center border border-bone/25 transition-colors hover:border-bone"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                data-hover
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-1 transition-all duration-500 ${
                  idx === i ? "w-8 bg-bone" : "w-3 bg-bone/25"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            data-hover
            className="flex h-10 w-10 items-center justify-center border border-bone/25 transition-colors hover:border-bone"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
