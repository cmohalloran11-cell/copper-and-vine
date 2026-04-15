import Link from "next/link";
import Reveal from "@/components/Reveal";

type Item = { name: string; description: string; price: string; note?: string };

const categories: { title: string; caption: string; items: Item[] }[] = [
  {
    title: "Starters",
    caption: "To begin — small plates meant for sharing",
    items: [
      {
        name: "Heirloom Tomato Tartine",
        description:
          "Sun-warmed tomatoes, whipped chèvre, basil oil, crushed black pepper, grilled levain.",
        price: "14",
      },
      {
        name: "Charred Gulf Octopus",
        description:
          "Smoked paprika, fingerling potatoes, preserved lemon aïoli, marcona almonds.",
        price: "18",
      },
      {
        name: "Burrata & Stone Fruit",
        description:
          "Local burrata, grilled peaches, torn basil, aged balsamic, flaked sea salt.",
        price: "16",
      },
      {
        name: "Wood-Roasted Beets",
        description:
          "Ruby and golden beets, whipped ricotta, pistachio dukkah, orange oil.",
        price: "13",
      },
      {
        name: "Steak Tartare",
        description:
          "Hand-cut tenderloin, Dijon, cornichons, cured yolk, grilled sourdough.",
        price: "19",
      },
    ],
  },
  {
    title: "Mains",
    caption: "From the hearth — our reason for opening the doors",
    items: [
      {
        name: "Braised Short Rib",
        description:
          "Red-wine braise, stone-ground grits, charred scallion, gremolata.",
        price: "36",
      },
      {
        name: "Cedar-Roasted Snapper",
        description:
          "Florida snapper, fennel confit, preserved lemon, brown butter.",
        price: "34",
      },
      {
        name: "Dry-Aged Ribeye",
        description:
          "14oz bone-in, smoked bone marrow butter, crispy shallots, watercress.",
        price: "52",
        note: "for two · 38",
      },
      {
        name: "Duck Breast à l'Orange",
        description:
          "Crispy-skin duck, bitter orange glaze, farro, roasted endive.",
        price: "32",
      },
      {
        name: "Wild Mushroom Risotto",
        description:
          "Carnaroli rice, chanterelles, black truffle, aged parmesan, chive oil.",
        price: "26",
      },
    ],
  },
  {
    title: "Sides",
    caption: "From the garden",
    items: [
      {
        name: "Charred Broccolini",
        description: "Calabrian chili, lemon, toasted breadcrumbs.",
        price: "10",
      },
      {
        name: "Duck-Fat Potatoes",
        description: "Confit rosemary, garlic, flaked salt.",
        price: "11",
      },
      {
        name: "Creamed Summer Corn",
        description: "Local corn, thyme, black pepper, cornbread crumble.",
        price: "9",
      },
      {
        name: "Grilled Asparagus",
        description: "Hollandaise, soft egg, crispy prosciutto.",
        price: "12",
      },
    ],
  },
  {
    title: "Desserts",
    caption: "To close — sweet and slow",
    items: [
      {
        name: "Honeycomb Crème Brûlée",
        description: "Wildflower honey, vanilla custard, candied orange.",
        price: "11",
      },
      {
        name: "Dark Chocolate Tart",
        description: "70% Valrhona, olive oil, flaked salt, crème fraîche.",
        price: "12",
      },
      {
        name: "Stone Fruit Galette",
        description: "Seasonal fruit, bourbon-vanilla ice cream, almond crumble.",
        price: "11",
      },
      {
        name: "Affogato al Vino",
        description: "Vanilla gelato, espresso, splash of amaro.",
        price: "10",
      },
      {
        name: "Cheese Board",
        description: "Three cheeses, local honeycomb, preserves, lavosh.",
        price: "18",
      },
    ],
  },
  {
    title: "Cocktails",
    caption: "Built to linger over",
    items: [
      {
        name: "The Vineyard",
        description: "Bourbon, Cocchi Americano, concord grape, lemon, black pepper.",
        price: "15",
      },
      {
        name: "Smoke & Sage",
        description: "Mezcal, sage-infused honey, grapefruit, chili tincture.",
        price: "16",
      },
      {
        name: "Orchard Old Fashioned",
        description: "Rye, spiced apple shrub, angostura, burnt cinnamon.",
        price: "15",
      },
      {
        name: "Copper Martini",
        description: "Gin, dry vermouth, orange bitters, lemon twist.",
        price: "14",
      },
      {
        name: "Garden Spritz",
        description: "Aperol, cucumber, basil, prosecco, soda.",
        price: "13",
      },
    ],
  },
  {
    title: "Wine",
    caption: "A short, opinionated list — ask for our full cellar",
    items: [
      {
        name: "Pét-Nat Rosé · Florida",
        description: "Swirlwind Vineyards, 2023.",
        price: "14",
        note: "glass · 52 btl",
      },
      {
        name: "Chenin Blanc · Loire",
        description: "Domaine des Pins, 2022.",
        price: "16",
        note: "glass · 62 btl",
      },
      {
        name: "Grenache · Côtes du Rhône",
        description: "Château du Courlis, 2021.",
        price: "15",
        note: "glass · 58 btl",
      },
      {
        name: "Nebbiolo · Langhe",
        description: "Poderi Marcarini, 2020.",
        price: "18",
        note: "glass · 74 btl",
      },
      {
        name: "Cabernet Franc · Finger Lakes",
        description: "Red Tail Ridge, 2021.",
        price: "17",
        note: "glass · 68 btl",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-28 bg-cream overflow-hidden grain">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(184,115,51,0.08),transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-[10px] tracking-ultra uppercase text-copper mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
              — Spring · 2026
            </p>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] text-olive animate-fade-up opacity-0" style={{ animationDelay: "0.3s" }}>
              The<br /><em className="text-copper font-normal">Menu</em>
            </h1>
            <p className="mt-10 font-serif-body text-xl md:text-2xl text-charcoal/70 italic max-w-xl leading-relaxed animate-fade-up opacity-0" style={{ animationDelay: "0.5s" }}>
              Our kitchen cooks to what the season is giving. Dishes change quietly,
              week to week. If something is out, something better is arriving.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="bg-cream pb-32">
        {categories.map((cat, ci) => (
          <section
            key={cat.title}
            className={`${ci % 2 === 1 ? "bg-cream-200" : "bg-cream"} py-24 md:py-32 px-6 md:px-10 relative grain overflow-hidden`}
          >
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-olive/20 pb-10">
                  <div>
                    <p className="text-[10px] tracking-ultra uppercase text-copper mb-4">
                      — {String(ci + 1).padStart(2, "0")}
                    </p>
                    <h2 className="font-display text-6xl md:text-8xl text-olive leading-none">
                      {cat.title}
                    </h2>
                  </div>
                  <p className="font-serif-body text-xl md:text-2xl italic text-charcoal/60 max-w-md md:text-right">
                    {cat.caption}
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-12 md:gap-y-14">
                {cat.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 80}>
                    <article>
                      <div className="flex items-baseline gap-4 mb-3">
                        <h3 className="font-display text-2xl md:text-3xl text-charcoal leading-tight flex-1">
                          {item.name}
                        </h3>
                        <span className="hidden md:block flex-1 border-b border-dotted border-charcoal/25 translate-y-[-6px]" />
                        <span className="font-serif-body text-2xl text-copper">
                          {item.price}
                        </span>
                      </div>
                      <p className="font-serif-body text-lg text-charcoal/70 italic leading-relaxed max-w-md">
                        {item.description}
                      </p>
                      {item.note && (
                        <p className="mt-2 text-[10px] tracking-ultra uppercase text-copper/80">
                          — {item.note}
                        </p>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Note + CTA */}
      <section className="bg-olive text-cream py-24 md:py-32 px-6 md:px-10 relative grain overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="font-serif-body text-xl md:text-2xl italic text-cream/80 leading-relaxed">
              Menus change with the season. Please notify your server of any
              allergies or dietary considerations — we'll take care of you.
            </p>
            <p className="mt-10 text-[10px] tracking-ultra uppercase text-copper-light">
              — 20% gratuity added to parties of six or more —
            </p>
            <Link
              href="/contact/"
              className="mt-12 inline-flex items-center text-[11px] tracking-ultra uppercase bg-copper text-cream px-10 py-5 hover:bg-copper-dark transition-colors"
            >
              Reserve a Table
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
