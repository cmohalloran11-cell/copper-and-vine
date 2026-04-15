import Link from "next/link";
import Reveal from "@/components/Reveal";

const values = [
  {
    title: "Grown Nearby",
    body: "We source from farms within sixty miles — Brooksville, Dade City, the Hernando sandhills. What's on your plate was walking, swimming, or rooted in the ground days ago, not weeks.",
  },
  {
    title: "Cooked in Season",
    body: "Our menu shifts as the calendar turns. If tomatoes aren't ready, they aren't on the plate. We trust the soil to tell us what the night should taste like.",
  },
  {
    title: "Left Better",
    body: "Kitchen scraps go to compost. Oils go to biodiesel. Uniforms are repaired, not replaced. Small things, done consistently, turn into something worth keeping.",
  },
];

const team = [
  {
    name: "Marguerite Ellis",
    role: "Chef · Co-Owner",
    bio: "Trained in Lyon, made her name at a two-Michelin tasting counter in Brooklyn. Came south looking for soil and a slower tempo.",
    tile: "tile-dish-3",
  },
  {
    name: "Daniel Park",
    role: "Chef · Co-Owner",
    bio: "Third-generation restaurateur from Queens. Runs the line, hand-cuts every steak, and has never missed a Sunday brunch.",
    tile: "tile-dish-4",
  },
  {
    name: "Isabela Reyes",
    role: "Beverage Director",
    bio: "Sommelier by training, cocktail obsessive by nature. Curates a list that leans toward small producers and unexpected bottles.",
    tile: "tile-dish-5",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-28 md:pt-56 md:pb-40 bg-cream overflow-hidden grain">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,rgba(61,74,58,0.08),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-4xl">
            <p className="text-[10px] tracking-ultra uppercase text-copper mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
              — Our Story
            </p>
            <h1 className="font-display text-6xl sm:text-7xl md:text-[7rem] leading-[0.95] text-olive animate-fade-up opacity-0" style={{ animationDelay: "0.3s" }}>
              Two chefs.<br /><em className="text-copper font-normal">One table.</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-6 md:px-10 pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] tile-dish-2 grain sticky top-32">
              <div className="absolute inset-0 bg-gradient-to-t from-olive-900/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-[10px] tracking-ultra uppercase text-cream/80">
                Marguerite & Daniel · 2023
              </div>
            </div>
          </Reveal>

          <Reveal delay={200} className="md:col-span-7 md:pt-12">
            <div className="space-y-8 font-serif-body text-xl md:text-2xl text-charcoal/85 leading-[1.7]">
              <p className="first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-copper">
                Marguerite and Daniel met in a cramped Brooklyn kitchen in 2016,
                working shoulder-to-shoulder through a hundred covers a night. They
                cooked hard, ate late, and talked — endlessly — about a different
                kind of restaurant.
              </p>
              <p>
                One where the menu shifted with the season, not the calendar. Where
                the farmer who grew the lettuce had a name, and sometimes dropped
                in for a glass of wine. Where forty seats felt like enough.
              </p>
              <p>
                In early 2023 they drove south looking for a storefront with good
                bones and a town that might want them. They found both on South Main
                Street, in a 1924 brick building that had been a druggist, a dress
                shop, and — briefly — a taxidermy studio.
              </p>
              <p>
                They stripped it to the walls, kept the original floor, and opened
                Copper &amp; Vine in the fall of 2024.
              </p>
              <p className="italic text-olive">
                &ldquo;We wanted a place rooted in community,&rdquo; Marguerite says.
                &ldquo;A room you come back to — for your birthday, for a Tuesday,
                for whatever the week brought.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-olive text-cream py-28 md:py-40 px-6 md:px-10 relative grain overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="mb-20 max-w-3xl">
              <p className="text-[10px] tracking-ultra uppercase text-copper-light mb-6">
                — What We Believe
              </p>
              <h2 className="font-display text-5xl md:text-7xl leading-[1.05]">
                Three things<br /><em className="text-copper-light font-normal">we try to do well.</em>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 150}>
                <div className="border-t border-copper-light/50 pt-8">
                  <p className="font-display text-6xl text-copper-light mb-6">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-3xl mb-5">{v.title}</h3>
                  <p className="font-serif-body text-lg italic text-cream/75 leading-relaxed">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-5">
                — The People
              </p>
              <h2 className="font-display text-5xl md:text-7xl text-olive leading-[1.05]">
                Who you'll meet
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={i * 150}>
                <div className="group">
                  <div className={`relative aspect-[3/4] ${p.tile} grain mb-6 overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-olive-900/60 to-transparent group-hover:from-olive-900/40 transition-all duration-700" />
                  </div>
                  <h3 className="font-display text-3xl text-olive mb-1">{p.name}</h3>
                  <p className="text-[10px] tracking-ultra uppercase text-copper mb-4">{p.role}</p>
                  <p className="font-serif-body text-lg italic text-charcoal/70 leading-relaxed">
                    {p.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-cream-200 py-24 md:py-32 px-6 md:px-10 relative grain overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="font-serif-body text-2xl md:text-3xl italic text-olive leading-relaxed">
              If you've read this far, you'd probably like the food.
            </p>
            <Link
              href="/contact/"
              className="mt-10 inline-flex items-center text-[11px] tracking-ultra uppercase bg-olive text-cream px-10 py-5 hover:bg-copper transition-colors"
            >
              Reserve a Table
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
