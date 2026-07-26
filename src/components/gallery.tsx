"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY, type GalleryItem } from "@/lib/data";
import { EASE, SectionHead } from "./ui";

const FILTERS = ["All", "Blackwork", "Fine Line", "Process", "Piercing"] as const;
type Filter = (typeof FILTERS)[number];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = GALLERY.filter((g) => filter === "All" || g.category === filter);

  const step = (dir: 1 | -1) => {
    setLightbox((cur) =>
      cur === null ? null : (cur + dir + items.length) % items.length,
    );
  };

  return (
    <section id="work" className="border-t border-bone/10 bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="05"
            label="Selected Work"
            lines={[<>Healed &</>, <><span className="text-stroke">documented</span></>]}
          />
          <div className="flex flex-wrap gap-2 pb-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f);
                  setLightbox(null);
                }}
                data-hover
                className={`border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                  filter === f
                    ? "border-bone bg-bone text-ink"
                    : "border-bone/20 text-smoke hover:border-bone hover:text-bone"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-14 columns-2 gap-4 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((g) => {
              const idx = items.indexOf(g);
              return (
                <motion.figure
                  key={g.src}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="group mb-4 break-inside-avoid"
                >
                  <button
                    onClick={() => setLightbox(idx)}
                    data-hover
                    className="relative block w-full overflow-hidden border border-bone/10"
                  >
                    <img
                      src={g.src}
                      alt={g.title}
                      loading="lazy"
                      className={`w-full object-cover grayscale contrast-125 transition-all duration-[1.2s] ease-out group-hover:scale-[1.05] group-hover:grayscale-0 ${
                        g.tall ? "aspect-[3/4]" : "aspect-[4/5]"
                      }`}
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3 pt-10 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-bone">
                        {g.title}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-ash">
                        {g.category}
                      </span>
                    </figcaption>
                  </button>
                </motion.figure>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && items[lightbox] && (
          <motion.div
            className="fixed inset-0 z-[88] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={(items[lightbox] as GalleryItem).src}
                alt={(items[lightbox] as GalleryItem).title}
                className="max-h-[78vh] w-auto border border-bone/15 object-contain grayscale"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg uppercase tracking-tight">
                    {(items[lightbox] as GalleryItem).title}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-smoke">
                    {(items[lightbox] as GalleryItem).category} · InkHot Tattoos
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => step(-1)}
                    data-hover
                    className="flex h-10 w-10 items-center justify-center border border-bone/25 hover:border-bone"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => step(1)}
                    data-hover
                    className="flex h-10 w-10 items-center justify-center border border-bone/25 hover:border-bone"
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
            <button
              onClick={() => setLightbox(null)}
              data-hover
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-bone/25 bg-ink/60 hover:border-bone"
              aria-label="Close lightbox"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
