import { MARQUEE_WORDS } from "@/lib/data";
import { Preloader, Hero } from "@/components/hero";
import { Nav, CartDrawer } from "@/components/nav";
import { About, Artists, Process, Services, Testimonials } from "@/components/sections";
import { Gallery } from "@/components/gallery";
import { Shop } from "@/components/shop";
import { Booking, Footer } from "@/components/booking";
import { Cursor, Marquee, MarqueeStar } from "@/components/ui";

export default function Page() {
  return (
    <>
      <Preloader />
      <Cursor />
      <Nav />
      <CartDrawer />
      <main>
        <Hero />

        {/* discipline marquee band */}
        <div className="border-y border-bone/10 bg-ink py-5">
          <Marquee duration={30}>
            {MARQUEE_WORDS.map((w, i) => (
              <span key={w} className="flex items-center">
                <span
                  className={`px-8 font-display text-4xl uppercase leading-none tracking-tight sm:text-6xl ${
                    i % 2 === 1 ? "text-stroke-thin" : "text-bone"
                  }`}
                >
                  {w}
                </span>
                <MarqueeStar className="h-4 w-4 shrink-0 text-smoke" />
              </span>
            ))}
          </Marquee>
        </div>

        <About />
        <Services />
        <Artists />
        <Process />
        <Testimonials />
        <Gallery />
        <Shop />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
