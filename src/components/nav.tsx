"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { goTo } from "@/lib/lenis";
import { useStore } from "@/lib/store";
import { EASE, Magnetic } from "./ui";

/* ----------------------------------- Logo ---------------------------------- */

export function SplatMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden>
      <path d="M32 6c2.5 4.5 6.8 2.6 8.4 6.8 4.8-2.2 7.6 1.4 6.2 5.4 5.2-.4 7.4 4.4 4 7.6 4.6 2.6 3 8.2-2 8.2 2.8 4.4-.6 9-5.4 7.4-.2 5-6 6.4-8.4 2.2-3 4-8.6 2.6-8.8-2.4-4.8 1.8-8.4-2.6-5.8-6.8-5.2-.2-6.6-6-2-8.4-3.4-3.4-1-8.4 3.8-7.6-1.2-4.4 2.2-7.8 6.6-5.6C29 8.6 30.4 6 32 6z" />
      <circle cx="10" cy="20" r="2.4" />
      <circle cx="55" cy="16" r="1.8" />
      <circle cx="52" cy="50" r="2.6" />
      <circle cx="13" cy="48" r="1.6" />
      <path
        d="M26 38l14-14m-4-1l5-1-1 5"
        stroke="#0a0a0a"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      data-hover
      className="group flex items-center gap-2.5"
      aria-label="InkHot Tattoos - back to top"
    >
      <SplatMark className="h-8 w-8 text-bone transition-transform duration-500 group-hover:rotate-[24deg]" />
      <span className="font-display text-lg uppercase leading-none tracking-wide">
        Ink&nbsp;Hot
      </span>
    </button>
  );
}

/* ----------------------------------- Nav ----------------------------------- */

const LINKS = [
  { id: "studio", label: "Studio" },
  { id: "services", label: "Services" },
  { id: "artists", label: "Artists" },
  { id: "work", label: "Work" },
  { id: "shop", label: "Shop" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setDrawerOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => goTo(id), open ? 60 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
          scrolled
            ? "border-b border-bone/10 bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <Logo onClick={() => window.scrollTo({ top: 0 })} />

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                data-hover
                className="link-sweep text-[11px] uppercase tracking-[0.26em] text-ash transition-colors hover:text-bone"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.25}>
              <button
                onClick={() => go("booking")}
                data-hover
                className="hidden border border-bone/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.26em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink sm:block"
              >
                Book now
              </button>
            </Magnetic>
            <button
              onClick={() => setDrawerOpen(true)}
              data-hover
              className="relative flex h-10 w-10 items-center justify-center border border-bone/25 text-bone transition-colors hover:border-bone"
              aria-label="Open cart"
            >
              <ShoppingBag size={16} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center bg-bone px-1 text-[9px] font-semibold text-ink"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setOpen(true)}
              data-hover
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-bone/25 md:hidden"
              aria-label="Open menu"
            >
              <span className="h-px w-4 bg-bone" />
              <span className="h-px w-4 bg-bone" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-ink px-6 py-5"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <Logo onClick={() => setOpen(false)} />
              <button
                onClick={() => setOpen(false)}
                data-hover
                className="flex h-10 w-10 items-center justify-center border border-bone/25"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-2">
              {[...LINKS, { id: "booking", label: "Book" }].map((l, i) => (
                <motion.button
                  key={l.id}
                  onClick={() => go(l.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                  className="flex items-baseline gap-4 py-2 text-left"
                >
                  <span className="text-[10px] text-smoke">0{i + 1}</span>
                  <span className="font-display text-5xl uppercase leading-none tracking-tight">
                    {l.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="mt-auto text-[10px] uppercase tracking-[0.28em] text-smoke">
              Nungambakkam, Chennai. Ph: +91 89393 94080
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------------------- Cart drawer ------------------------------- */

export function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, setQty, remove, subtotal, clear, toast } =
    useStore();
  const [placed, setPlaced] = useState(false);

  const checkout = () => {
    setPlaced(true);
    clear();
    toast("Order placed - confirmation sent");
    window.setTimeout(() => setPlaced(false), 4000);
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[82] bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[85] flex h-full w-full max-w-md flex-col border-l border-bone/10 bg-coal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="flex items-center justify-between border-b border-bone/10 px-6 py-5">
              <span className="text-[11px] uppercase tracking-[0.3em]">
                Your bag ({items.reduce((n, i) => n + i.qty, 0)})
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                data-hover
                className="flex h-9 w-9 items-center justify-center border border-bone/20 hover:border-bone"
                aria-label="Close cart"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {placed ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-bone/30">
                    <ArrowUpRight size={20} />
                  </span>
                  <p className="font-display text-2xl uppercase">Order placed</p>
                  <p className="max-w-[240px] text-xs leading-relaxed text-smoke">
                    A confirmation is on its way. Vouchers arrive instantly;
                    jewelry &amp; aftercare ship across India within 5 days.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag size={26} className="text-smoke" />
                  <p className="text-xs uppercase tracking-[0.24em] text-smoke">
                    Your bag is empty
                  </p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      goTo("shop");
                    }}
                    data-hover
                    className="border border-bone/30 px-5 py-2.5 text-[10px] uppercase tracking-[0.24em] hover:border-bone"
                  >
                    Browse the shop
                  </button>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <div className="h-24 w-20 shrink-0 overflow-hidden border border-bone/10">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover grayscale"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.24em] text-smoke">
                              {item.tag}
                            </p>
                            <p className="mt-1 text-sm font-medium">{item.name}</p>
                          </div>
                          <button
                            onClick={() => remove(item.id)}
                            data-hover
                            className="text-smoke transition-colors hover:text-bone"
                            aria-label={`Remove ${item.name}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-bone/20">
                            <button
                              onClick={() => setQty(item.id, item.qty - 1)}
                              data-hover
                              className="flex h-7 w-7 items-center justify-center hover:bg-bone/10"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => setQty(item.id, item.qty + 1)}
                              data-hover
                              className="flex h-7 w-7 items-center justify-center hover:bg-bone/10"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm tabular-nums">
                            ₹{(item.price * item.qty).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && !placed && (
              <div className="border-t border-bone/10 px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-smoke">
                    Subtotal
                  </span>
                  <span className="font-display text-xl tabular-nums">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  onClick={checkout}
                  data-hover
                  className="mt-4 w-full bg-bone py-4 text-[11px] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-ash"
                >
                  Checkout
                </button>
                <p className="mt-3 text-center text-[9px] uppercase tracking-[0.2em] text-smoke">
                  Secure checkout · UPI, cards & EMI
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
