import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-olive text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand / newsletter */}
          <div className="md:col-span-5">
            <h3 className="font-display text-3xl md:text-4xl leading-tight">
              Copper <span className="text-copper-light">&</span> Vine
            </h3>
            <p className="mt-4 font-serif-body text-lg italic text-cream/80 max-w-sm">
              Farm-inspired dining in the heart of Brooksville.
            </p>

            <form className="mt-10 max-w-sm" action="#" method="post">
              <label className="block text-[10px] tracking-ultra uppercase text-cream/60 mb-3">
                Join the table — seasonal updates
              </label>
              <div className="flex border-b border-cream/30 focus-within:border-copper-light transition-colors">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[10px] tracking-ultra uppercase text-copper-light hover:text-cream transition-colors pl-4"
                >
                  Subscribe →
                </button>
              </div>
            </form>
          </div>

          {/* Visit */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] tracking-ultra uppercase text-copper-light mb-6">
              Visit
            </h4>
            <address className="not-italic font-serif-body text-lg leading-relaxed text-cream/90">
              118 S Main St<br />
              Brooksville, FL 34601
            </address>
            <p className="mt-5 text-sm text-cream/70">
              <a href="tel:+13525550283" className="hover:text-copper-light transition-colors">
                (352) 555-0283
              </a>
              <br />
              <a href="mailto:hello@copperandvine.com" className="hover:text-copper-light transition-colors">
                hello@copperandvine.com
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] tracking-ultra uppercase text-copper-light mb-6">
              Hours
            </h4>
            <ul className="space-y-2 text-sm text-cream/80 font-serif-body text-base">
              <li className="flex justify-between gap-4"><span>Tue–Thu</span><span>4–9pm</span></li>
              <li className="flex justify-between gap-4"><span>Fri–Sat</span><span>4–10pm</span></li>
              <li className="flex justify-between gap-4"><span>Sun</span><span>10am–2pm</span></li>
              <li className="flex justify-between gap-4 text-cream/50"><span>Mon</span><span>Closed</span></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] tracking-ultra uppercase text-copper-light mb-6">
              Explore
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/menu/" className="hover:text-copper-light transition-colors">Menu</Link></li>
              <li><Link href="/about/" className="hover:text-copper-light transition-colors">Our Story</Link></li>
              <li><Link href="/contact/" className="hover:text-copper-light transition-colors">Reservations</Link></li>
              <li><a href="#" className="hover:text-copper-light transition-colors">Private Events</a></li>
              <li><a href="#" className="hover:text-copper-light transition-colors">Gift Cards</a></li>
            </ul>

            <div className="mt-8 flex gap-5 text-cream/70">
              <a href="#" aria-label="Instagram" className="hover:text-copper-light transition-colors text-xs tracking-widest uppercase">Ig</a>
              <a href="#" aria-label="Facebook" className="hover:text-copper-light transition-colors text-xs tracking-widest uppercase">Fb</a>
              <a href="#" aria-label="OpenTable" className="hover:text-copper-light transition-colors text-xs tracking-widest uppercase">Ot</a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-cream/50 tracking-wide">
            © {new Date().getFullYear()} Copper & Vine Kitchen. All rights reserved.
          </p>
          <p className="text-[10px] tracking-ultra uppercase text-cream/40">
            Crafted with intention in Brooksville, Florida
          </p>
        </div>
      </div>
    </footer>
  );
}
