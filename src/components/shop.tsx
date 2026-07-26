"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { EASE, Marquee, MarqueeStar, SectionHead } from "./ui";

type Product = {
  id: number;
  name: string;
  tag: string;
  category: string;
  price: number;
  image: string;
  description: string | null;
};

/* Next flash drop: 9 days out, fixed per session */
const DROP_TARGET = Date.now() + 9 * 86400000 + 7 * 3600000 + 42 * 60000;

function useCountdown(target: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
}

function ProductCard({ p, i }: { p: Product; i: number }) {
  const { add, toast, setDrawerOpen } = useStore();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add({ id: p.id, name: p.name, price: p.price, image: p.image, tag: p.tag });
    toast(`${p.name} added to bag`);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay: (i % 4) * 0.07 }}
      className="group"
      data-hover
    >
      <div className="relative overflow-hidden border border-bone/10 bg-graphite">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover grayscale contrast-125 transition-all duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-ash backdrop-blur-sm">
          {p.tag}
        </span>
        <span className="absolute right-3 top-3 font-display text-sm text-bone/40">
          {String(i + 1).padStart(2, "0")}
        </span>
        <button
          onClick={onAdd}
          data-hover
          className={`absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 py-3.5 text-[10px] uppercase tracking-[0.26em] transition-all duration-500 group-hover:translate-y-0 ${
            added ? "bg-bone text-ink" : "bg-ink/85 text-bone backdrop-blur-sm hover:bg-bone hover:text-ink"
          }`}
        >
          {added ? "Added ✓" : (
            <>
              <Plus size={13} /> Add to bag
            </>
          )}
        </button>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium leading-tight">{p.name}</p>
        <p className="font-display text-base tabular-nums text-ash">
          ₹{p.price.toLocaleString("en-IN")}
        </p>
      </div>
      <p className="mt-1 line-clamp-1 text-[11px] text-smoke">{p.description}</p>
      <button
        onClick={() => {
          onAdd();
          setDrawerOpen(true);
        }}
        data-hover
        className="link-sweep mt-2 text-[10px] uppercase tracking-[0.22em] text-smoke hover:text-bone"
      >
        Quick buy
      </button>
    </motion.div>
  );
}

export function Shop() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState(false);
  const countdown = useCountdown(DROP_TARGET);

  useEffect(() => {
    let alive = true;
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (alive) setProducts(d.products ?? []);
      })
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  const categories = useMemo(() => {
    if (!products) return [];
    return ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  }, [products]);
  const [cat, setCat] = useState("All");

  const visible = products?.filter((p) => cat === "All" || p.category === cat) ?? [];

  return (
    <section id="shop" className="relative border-t border-bone/10 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            index="06"
            label="The Shop"
            lines={[<>Flash &</>, <><span className="text-stroke">objects</span></>]}
          />
          <div className="pb-2 text-right">
            <p className="text-[10px] uppercase tracking-[0.26em] text-smoke">
              Next flash drop
            </p>
            <p className="mt-1 font-display text-xl tabular-nums tracking-wide text-bone">
              {countdown}
            </p>
          </div>
        </div>
      </div>

      {/* drop marquee */}
      <div className="my-12 border-y border-bone/10 py-4">
        <Marquee duration={22}>
          {["New flash drop live now", "Free shipping over ₹2,000", "Implant-grade titanium only", "Get inked now, pay later"].map(
            (w) => (
              <span
                key={w}
                className="flex items-center font-display text-xl uppercase tracking-wide text-ash sm:text-2xl"
              >
                <span className="px-6">{w}</span>
                <MarqueeStar className="h-3.5 w-3.5 text-smoke" />
              </span>
            ),
          )}
        </Marquee>
      </div>

      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-10 flex flex-wrap gap-2">
          {(categories.length ? categories : ["All"]).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              data-hover
              className={`border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                cat === c
                  ? "border-bone bg-bone text-ink"
                  : "border-bone/20 text-smoke hover:border-bone hover:text-bone"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {error ? (
          <p className="py-20 text-center text-sm text-smoke">
            The shop is restocking - check back shortly.
          </p>
        ) : products === null ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] w-full bg-graphite" />
                <div className="mt-3 h-3 w-2/3 bg-graphite" />
              </div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <p className="py-20 text-center text-sm text-smoke">Nothing in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {visible.map((p, i) => (
              <ProductCard key={p.id} p={p} i={i} />
            ))}
          </div>
        )}

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 sm:flex-row">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-smoke">
            <ShoppingBag size={14} /> Every flash design is retired after the drop
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-smoke">
            Ships across India · EMI at checkout
          </p>
        </div>
      </div>
    </section>
  );
}
