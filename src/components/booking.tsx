"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { ARTISTS, SERVICES } from "@/lib/data";
import { goTo } from "@/lib/lenis";
import { useStore } from "@/lib/store";
import { SplatMark } from "./nav";
import { EASE, FadeIn, Magnetic, Reveal, SectionHead } from "./ui";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.6 3h3l-6.6 7.6L21.8 21h-6.1l-4.8-6.3L5.4 21h-3l7.1-8.1L2.5 3h6.2l4.3 5.7L17.6 3zm-1.1 16.2h1.7L7.9 4.7H6.1l10.4 14.5z" />
    </svg>
  );
}

export function Booking() {
  const { toast } = useStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: SERVICES[0].title,
    artist: "First available",
    date: "",
    details: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("bad status");
      setStatus("done");
      toast("Request received - we'll reply within 24h");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="booking" className="border-t border-bone/10 bg-coal py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <SectionHead
            index="07"
            label="Bookings"
            lines={[<>Claim your</>, <><span className="font-editorial lowercase italic">skin</span> slot</>]}
          />
          <FadeIn delay={0.15} className="mt-10 max-w-md">
            <p className="text-sm leading-relaxed text-ash">
              Tell us the idea, the placement, and roughly when. We reply within
              24 hours with a consult slot. Ask us about Get Inked Now, Pay
              Later. Piercings also welcome as walk-ins, any day from noon.
            </p>
          </FadeIn>
          <FadeIn delay={0.25} className="mt-10 space-y-5 text-sm">
            <p className="flex items-start gap-3 text-ash">
              <MapPin size={15} className="mt-0.5 shrink-0 text-smoke" /> No.16, First Floor,
              Mahalingapuram Main Rd, opp. Brownstone Apartments, Nungambakkam,
              Chennai 600034
            </p>
            <p className="flex items-center gap-3 text-ash">
              <Clock size={15} className="text-smoke" /> All days · 9:00 AM – 9:00 PM
            </p>
            <p className="flex items-center gap-3 text-ash">
              <Mail size={15} className="text-smoke" /> hello@inkhottattoo.com
            </p>
            <p className="flex items-center gap-3 text-ash">
              <Phone size={15} className="text-smoke" /> +91 89393 94080
            </p>
          </FadeIn>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex h-full min-h-[420px] flex-col items-center justify-center gap-5 border border-bone/15 p-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 16 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-bone/40"
                >
                  <Check size={22} />
                </motion.span>
                <p className="font-display text-3xl uppercase tracking-tight">
                  Request in
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-smoke">
                  Thanks {form.name.split(" ")[0] || "-"}. Watch your inbox for a
                  consult slot from the {form.artist === "First available" ? "next available artist" : form.artist}.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({ ...form, details: "" });
                  }}
                  data-hover
                  className="link-sweep text-[11px] uppercase tracking-[0.24em] text-ash"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="grid gap-7 sm:grid-cols-2"
              >
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">Name *</span>
                  <input
                    className="field"
                    value={form.name}
                    onChange={(e) => set("name")(e.target.value)}
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">Email *</span>
                  <input
                    className="field"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email")(e.target.value)}
                    placeholder="you@email.com"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">Service</span>
                  <select
                    className="field"
                    value={form.service}
                    onChange={(e) => set("service")(e.target.value)}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.index}>{s.title}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">Artist</span>
                  <select
                    className="field"
                    value={form.artist}
                    onChange={(e) => set("artist")(e.target.value)}
                  >
                    <option>First available</option>
                    {ARTISTS.map((a) => (
                      <option key={a.name}>{a.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">Preferred date</span>
                  <input
                    className="field [color-scheme:dark]"
                    type="date"
                    value={form.date}
                    onChange={(e) => set("date")(e.target.value)}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.24em] text-smoke">The idea</span>
                  <textarea
                    className="field resize-none"
                    rows={4}
                    value={form.details}
                    onChange={(e) => set("details")(e.target.value)}
                    placeholder="Subject, placement, size, references…"
                  />
                </label>
                <div className="sm:col-span-2">
                  {status === "error" && (
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] text-ash">
                      Please add your name and a valid email.
                    </p>
                  )}
                  <Magnetic className="inline-block">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      data-hover
                      className="group flex w-full items-center justify-center gap-3 bg-bone px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-ash disabled:opacity-60 sm:w-auto"
                    >
                      {status === "sending" ? "Sending…" : "Request a slot"}
                      <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </Magnetic>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer --------------------------------- */

export function Footer() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  const subscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast("Enter a valid email to join");
      return;
    }
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubbed(true);
      toast("You're on the drop list");
    } catch {
      toast("Couldn't subscribe T-T\n try again");
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-bone/10">
      {/* newsletter */}
      <div className="border-b border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-6 py-14 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-smoke">The drop list</p>
            <p className="mt-2 font-display text-3xl uppercase tracking-tight sm:text-4xl">
              First ink on every drop
            </p>
          </div>
          {subbed ? (
            <p className="flex items-center gap-2 text-sm text-ash">
              <Check size={15} /> You're in. Watch your inbox.
            </p>
          ) : (
            <form onSubmit={subscribe} className="flex w-full max-w-md items-center gap-3">
              <input
                className="field flex-1"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
              />
              <Magnetic strength={0.2}>
                <button
                  type="submit"
                  data-hover
                  className="flex h-11 w-11 shrink-0 items-center justify-center bg-bone text-ink transition-colors hover:bg-ash"
                  aria-label="Subscribe"
                >
                  <ArrowUpRight size={16} />
                </button>
              </Magnetic>
            </form>
          )}
        </div>
      </div>

      {/* giant wordmark */}
      <div className="mx-auto max-w-[1400px] px-6 pt-16">
        <div className="overflow-hidden">
          <Reveal>
            <p className="text-stroke-thin whitespace-nowrap font-display text-[17.5vw] uppercase leading-[0.85] tracking-tight lg:text-[15.5vw]">
              InkHot
            </p>
          </Reveal>
        </div>
      </div>

      {/* link columns */}
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-smoke">Visit</p>
          <p className="text-sm leading-relaxed text-ash">
            No.16, Mahalingapuram Main Rd
            <br />
            Nungambakkam, Chennai 600034
          </p>
          <p className="mt-3 text-sm text-ash">All days · 9am–9pm</p>
        </div>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-smoke">Contact</p>
          <a href="mailto:hello@inkhottattoo.com" data-hover className="link-sweep block text-sm text-ash">
            hello@inkhottattoo.com
          </a>
          <a href="tel:+918939394080" data-hover className="link-sweep mt-2 block text-sm text-ash">
            +91 89393 94080
          </a>
        </div>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-smoke">Follow</p>
          <div className="flex gap-3">
            {[
              { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/inkhot_tattoos" },
              { icon: XIcon, label: "X / Twitter", href: "https://instagram.com/inkhot_tattoos" },
              { icon: Mail, label: "Email", href: "mailto:hello@inkhottattoo.com" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                data-hover
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border border-bone/20 text-ash transition-colors hover:border-bone hover:text-bone"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-smoke">Explore</p>
          {["studio", "services", "artists", "work", "shop", "booking"].map((id) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              data-hover
              className="link-sweep block py-1 text-left text-sm capitalize text-ash"
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] uppercase tracking-[0.24em] text-smoke sm:flex-row">
          <span className="flex items-center gap-2">
            <SplatMark className="h-4 w-4 text-smoke" /> © 2026 InkHot Tattoos
          </span>
          <span>Body art · Piercing · Chennai</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-hover
            className="link-sweep flex items-center gap-1 text-ash"
          >
            Back to top <ArrowUpRight size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
