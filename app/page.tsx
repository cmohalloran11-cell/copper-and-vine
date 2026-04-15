import Link from "next/link";
import Reveal from "@/components/Reveal";

const featured = [
  {
    name: "Heirloom Tomato Tartine",
    description:
      "Sun-warmed tomatoes, whipped chèvre, basil oil, crushed black pepper on grilled levain.",
    tile: "tile-dish-1",
  },
  {
    name: "Braised Short Rib",
    description:
      "Red-wine braise over stone-ground grits, charred scallion, gremolata.",
    tile: "tile-dish-2",
  },
  {
    name: "Cedar-Roasted Snapper",
    description:
      "Florida snapper, fennel confit, preserved lemon, brown butter.",
    tile: "tile-dish-4",
  },
  {
    name: "Honeycomb Crème Brûlée",
    description:
      "Local wildflower honey, vanilla custard, torched sugar, candied orange.",
    tile: "tile-dish-3",
  },
];

const instagramTiles = [
  "tile-dish-1",
  "tile-dish-2",
  "tile-dish-3",
  "tile-dish-4",
  "tile-dish-5",
  "tile-dish-6",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden grain">
        {/* Atmospheric backdrop */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-olive-900 via-olive-800 to-olive-700 animate-slow-zoom" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(184,115,51,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(212,147,90,0.18),transparent_50%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-olive-900/80 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-20 w-full">
          <div className="max-w-4xl">
            <p className="text-[11px] tracking-ultra uppercase text-copper-light mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
              — Est. Brooksville · Florida
            </p>
            <h1
              className="font-display text-cream leading-[0.95] text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] animate-fade-up opacity-0"
              style={{ animationDelay: "0.4s" }}
            >
              Where every plate<br />
              <em className="text-copper-light font-normal">tells a story.</em>
            </h1>
            <p
              className="mt-10 max-w-xl font-serif-body text-xl md:text-2xl text-cream/85 leading-relaxed animate-fade-up opacity-0"
              style={{ animationDelay: "0.7s" }}
            >
              Seasonal American fare grown within sixty miles of our table.
              Craft cocktails built for lingering. A room meant for returning to.
            </p>

            <div
              className="mt-12 flex flex-col sm:flex-row gap-5 animate-fade-up opacity-0"
              style={{ animationDelay: "0.9s" }}
            >
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center text-[11px] tracking-ultra uppercase bg-copper text-cream px-9 py-5 hover:bg-copper-dark transition-colors"
              >
                Reserve a Table
              </Link>
              <Link
                href="/menu/"
                className="inline-flex items-center justify-center text-[11px] tracking-ultra uppercase text-cream border border-cream/40 px-9 py-5 hover:border-copper-light hover:text-copper-light transition-colors"
              >
                View the Menu
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/50 text-[10px] tracking-ultra uppercase animate-fade-in opacity-0" style={{ animationDelay: "1.4s" }}>
          <div className="flex flex-col items-center gap-3">
            <span>Scroll</span>
            <span className="block w-px h-12 bg-cream/30" />
          </div>
        </div>
      </section>

      {/* INTRO QUOTE */}
      <section className="py-32 md:py-44 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-[10px] tracking-ultra uppercase text-copper mb-10">
              — The Kitchen
            </p>
            <p className="font-serif-body text-3xl md:text-5xl leading-[1.25] text-olive italic font-light">
              &ldquo;We cook the way we eat at home — quietly, patiently,
              with what the land gives us that week.&rdquo;
            </p>
            <p className="mt-10 text-[11px] tracking-ultra uppercase text-charcoal/60">
              Chef Marguerite Ellis · Chef Daniel Park
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="bg-olive text-cream py-28 md:py-40 relative overflow-hidden grain">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
              <div>
                <p className="text-[10px] tracking-ultra uppercase text-copper-light mb-5">
                  — From the Menu
                </p>
                <h2 className="font-display text-5xl md:text-7xl leading-none">
                  This season,<br />
                  <em className="text-copper-light font-normal">we are cooking</em>
                </h2>
              </div>
              <Link
                href="/menu/"
                className="text-[11px] tracking-ultra uppercase border-b border-copper-light pb-2 self-start hover:text-copper-light transition-colors"
              >
                See the Full Menu →
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-20">
            {featured.map((dish, i) => (
              <Reveal key={dish.name} delay={i * 120}>
                <article className="group cursor-default">
                  <div
                    className={`relative aspect-[4/5] mb-8 overflow-hidden ${dish.tile} grain`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-olive-900/60 via-transparent to-transparent group-hover:from-olive-900/40 transition-all duration-700" />
                    <div className="absolute bottom-6 left-6 text-[10px] tracking-ultra uppercase text-cream/70">
                      Copper & Vine
                    </div>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl mb-4 leading-tight group-hover:text-copper-light transition-colors">
                    {dish.name}
                  </h3>
                  <p className="font-serif-body text-lg text-cream/75 leading-relaxed max-w-md italic">
                    {dish.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AMBIANCE */}
      <section className="py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
            <Reveal className="md:col-span-7">
              <div className="relative aspect-[5/4] tile-dish-2 grain overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-olive-900/40 to-transparent" />
                <div className="absolute bottom-6 left-6 text-[10px] tracking-ultra uppercase text-cream/70">
                  The Dining Room
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="md:col-span-5">
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-6">
                — The Room
              </p>
              <h2 className="font-display text-5xl md:text-6xl text-olive leading-[1.05] mb-8">
                An unhurried<br />evening, always.
              </h2>
              <p className="font-serif-body text-xl text-charcoal/75 leading-relaxed italic mb-6">
                Warm brass, worn oak, candlelight that softens as the hours turn.
                Our dining room seats forty — by design.
              </p>
              <p className="font-serif-body text-xl text-charcoal/75 leading-relaxed italic">
                Outside, the patio opens to Main Street under a canopy of bistro
                lights. A private room upstairs seats twelve for quiet gatherings.
              </p>

              <div className="mt-12 grid grid-cols-2 gap-8 max-w-md">
                <div>
                  <p className="font-display text-4xl text-copper">40</p>
                  <p className="text-[10px] tracking-ultra uppercase text-charcoal/60 mt-2">
                    Seats inside
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl text-copper">24</p>
                  <p className="text-[10px] tracking-ultra uppercase text-charcoal/60 mt-2">
                    On the patio
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HOURS + LOCATION */}
      <section className="bg-cream-200 py-28 md:py-36 px-6 md:px-10 relative grain overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <Reveal>
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-6">
                — Visit Us
              </p>
              <h2 className="font-display text-5xl md:text-6xl text-olive leading-[1.05] mb-10">
                Downtown<br />Brooksville.
              </h2>
              <address className="not-italic font-serif-body text-2xl text-charcoal leading-relaxed">
                118 S Main Street<br />
                Brooksville, Florida 34601
              </address>
              <p className="mt-8 text-sm text-charcoal/70 space-y-1">
                <a href="tel:+13525550283" className="block hover:text-copper transition-colors">
                  (352) 555-0283
                </a>
                <a href="mailto:hello@copperandvine.com" className="block hover:text-copper transition-colors">
                  hello@copperandvine.com
                </a>
              </p>
              <Link
                href="/contact/"
                className="mt-10 inline-block text-[11px] tracking-ultra uppercase border-b border-copper pb-2 hover:text-copper transition-colors"
              >
                Book a Table →
              </Link>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-6">
                — Hours
              </p>
              <ul className="divide-y divide-olive/15">
                {[
                  ["Monday", "Closed"],
                  ["Tuesday", "4:00 – 9:00 pm"],
                  ["Wednesday", "4:00 – 9:00 pm"],
                  ["Thursday", "4:00 – 9:00 pm"],
                  ["Friday", "4:00 – 10:00 pm"],
                  ["Saturday", "4:00 – 10:00 pm"],
                  ["Sunday Brunch", "10:00 am – 2:00 pm"],
                ].map(([day, hours]) => (
                  <li key={day} className="flex justify-between items-baseline py-4">
                    <span className="font-serif-body text-xl text-charcoal">{day}</span>
                    <span className="font-serif-body text-xl text-charcoal/70 italic">{hours}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-l-2 border-copper pl-5">
                <p className="text-[10px] tracking-ultra uppercase text-copper mb-2">Happy Hour</p>
                <p className="font-serif-body text-lg text-charcoal/80 italic">
                  Tuesday – Friday · 4:00 – 6:00 pm
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INSTAGRAM GRID */}
      <section className="py-28 md:py-36 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-5">
                @copperandvine
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-olive">
                From our table to yours
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
            {instagramTiles.map((tile, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className={`aspect-square ${tile} grain relative group cursor-pointer overflow-hidden`}>
                  <div className="absolute inset-0 bg-olive-900/0 group-hover:bg-olive-900/40 transition-colors duration-500 flex items-center justify-center">
                    <span className="text-[9px] tracking-ultra uppercase text-cream opacity-0 group-hover:opacity-100 transition-opacity">
                      Copper & Vine
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="bg-olive text-cream py-28 md:py-40 relative overflow-hidden grain">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,115,51,0.2),transparent_60%)]" />
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center relative">
          <Reveal>
            <p className="text-[10px] tracking-ultra uppercase text-copper-light mb-8">
              — Reservations
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-[1.05]">
              Come sit with us<br />
              <em className="text-copper-light font-normal">a while.</em>
            </h2>
            <p className="mt-10 font-serif-body text-xl md:text-2xl text-cream/80 italic max-w-2xl mx-auto leading-relaxed">
              Tables open thirty days in advance. Walk-ins welcomed at the bar.
            </p>
            <Link
              href="/contact/"
              className="mt-12 inline-flex items-center text-[11px] tracking-ultra uppercase bg-copper text-cream px-10 py-5 hover:bg-copper-dark transition-colors"
            >
              Reserve Your Table
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
