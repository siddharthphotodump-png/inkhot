"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { IMG } from "@/lib/data";
import { goTo } from "@/lib/lenis";
import { EASE, Magnetic, SpinBadge } from "./ui";

/* -------------------------------- Preloader -------------------------------- */

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        window.setTimeout(() => setDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  const letters = "INKHOT".split("");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 sm:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-smoke">
            <span>InkHot Tattoos</span>
            <span>Chennai</span>
          </div>
          <div className="overflow-hidden">
            <div className="flex justify-center font-display text-[16vw] uppercase leading-none tracking-tight">
              {letters.map((l, i) => (
                <motion.span
                  key={i}
                  className={l === " " ? "w-[0.4em]" : ""}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.05 }}
                >
                  {l === " " ? "" : l}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-[10px] uppercase tracking-[0.3em] text-smoke">
              Loading the studio
            </span>
            <span className="font-display text-3xl text-bone tabular-nums">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------------------------- 3D blob --------------------------------- */

function InkBlob() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0026;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      state.pointer.y * 0.35,
      0.04,
    );
    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      state.pointer.x * 0.25,
      0.04,
    );
  });
  return (
    <mesh ref={ref} scale={1.55}>
      <icosahedronGeometry args={[1.15, 32]} />
      <MeshDistortMaterial
        color="#161616"
        roughness={0.22}
        metalness={0.92}
        distort={0.42}
        speed={1.7}
      />
    </mesh>
  );
}

function BlobCanvas() {
  return (
    <div className="pointer-events-none h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 4, 6]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[-6, -3, 2]} intensity={0.9} color="#9a9a9a" />
        <InkBlob />
      </Canvas>
    </div>
  );
}

/* ----------------------------------- Hero ---------------------------------- */

export function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(typeRef.current, {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.fromTo(
        imgRef.current,
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="relative min-h-[100svh] overflow-hidden">
      {/* 3D ink blob */}
      <div className="absolute -right-[18%] top-[6%] h-[70vmin] w-[70vmin] opacity-90 md:-right-[6%]">
        <BlobCanvas />
      </div>

      {/* faint grid lines */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1400px] grid-cols-4 px-6 lg:grid">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-l border-bone/[0.05] last:border-r" />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-10 pt-32 sm:pt-36">
        {/* top meta */}
        <div className="absolute left-6 right-6 top-28 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-smoke sm:top-32">
          <span>Best Tattoo Studio in Chennai</span>
          <span className="hidden sm:block">Nungambakkam, Chennai, IN</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bone opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bone" />
            </span>
            Booking open
          </span>
        </div>

        <div ref={typeRef} className="will-change-transform">
          <h1 className="font-display uppercase leading-[0.82] tracking-[-0.01em]">
            <span className="block text-[21vw] sm:text-[19vw] lg:text-[15.5vw]">
              Ink
            </span>
            <span className="relative block text-[21vw] sm:text-[19vw] lg:text-[15.5vw]">
              <span className="text-stroke">Hot</span>
              <span className="absolute -top-[0.12em] left-[0.5em] font-editorial text-[9vw] italic lowercase tracking-normal text-bone sm:text-[8vw] lg:text-[6.5vw]">
                tattoos
              </span>
            </span>
          </h1>
        </div>

        {/* bottom row */}
        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-ash">
              Chennai&apos;s premium tattoo &amp; piercing studio. One-of-one
              custom ink, drawn for you and never repeated; in a spotless,
              hygienic space. Get inked now, pay later.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  onClick={() => goTo("booking")}
                  data-hover
                  className="group flex items-center gap-3 bg-bone px-7 py-4 text-[11px] uppercase tracking-[0.26em] text-ink transition-colors duration-300 hover:bg-ash"
                >
                  Book a session
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={() => goTo("work")}
                  data-hover
                  className="group flex items-center gap-3 border border-bone/30 px-7 py-4 text-[11px] uppercase tracking-[0.26em] text-bone transition-colors duration-300 hover:border-bone"
                >
                  View the work
                </button>
              </Magnetic>
            </div>
          </div>

          {/* hero image card */}
          <div ref={imgRef} className="relative hidden md:block">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 1.9 }}
              className="group relative w-56 overflow-hidden border border-bone/10 lg:w-64"
            >
              <img
                src={IMG.heroMachine}
                alt="Tattoo machine under a ring light"
                className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/80 px-3 py-2 text-[9px] uppercase tracking-[0.24em] text-ash backdrop-blur-sm">
                <span>House machine №7</span>
                <ArrowDownRight size={12} />
              </div>
            </motion.div>
            <SpinBadge className="absolute -left-12 -top-12 h-24 w-24" />
          </div>
        </div>

        {/* scroll cue */}
        <div className="mt-10 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-smoke">
          <motion.span
            className="block h-10 w-px origin-top bg-bone/60"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          Scroll to enter
        </div>
      </div>
    </section>
  );
}
