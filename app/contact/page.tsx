"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    party: "2",
    notes: "",
  });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const times = [
    "4:00 pm", "4:30 pm", "5:00 pm", "5:30 pm", "6:00 pm", "6:30 pm",
    "7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm",
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-28 bg-cream overflow-hidden grain">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(184,115,51,0.08),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-[10px] tracking-ultra uppercase text-copper mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
              — Reservations · Inquiries
            </p>
            <h1 className="font-display text-6xl sm:text-7xl md:text-[7rem] leading-[0.95] text-olive animate-fade-up opacity-0" style={{ animationDelay: "0.3s" }}>
              Join us at<br /><em className="text-copper font-normal">the table.</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="bg-cream-100 border border-olive/10 p-8 md:p-12">
              {submitted ? (
                <div className="text-center py-16">
                  <p className="text-[10px] tracking-ultra uppercase text-copper mb-6">— Received</p>
                  <h3 className="font-display text-4xl md:text-5xl text-olive mb-6">
                    Thank you, {form.name.split(" ")[0] || "friend"}.
                  </h3>
                  <p className="font-serif-body text-xl italic text-charcoal/70 max-w-md mx-auto leading-relaxed">
                    We'll confirm your table within a few hours. Keep an eye
                    on your inbox — and we'll see you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-8">
                  <div>
                    <p className="text-[10px] tracking-ultra uppercase text-copper mb-2">— Request a Table</p>
                    <h2 className="font-display text-4xl md:text-5xl text-olive">
                      Tell us a little
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field label="Full Name" required>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none"
                      />
                    </Field>
                    <Field label="Phone" required>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none"
                      />
                    </Field>
                  </div>

                  <Field label="Email" required>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none"
                    />
                  </Field>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Field label="Date" required>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal focus:outline-none"
                      />
                    </Field>
                    <Field label="Time" required>
                      <select
                        required
                        value={form.time}
                        onChange={(e) => update("time", e.target.value)}
                        className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal focus:outline-none"
                      >
                        <option value="">Select time</option>
                        {times.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Party Size" required>
                      <select
                        required
                        value={form.party}
                        onChange={(e) => update("party", e.target.value)}
                        className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal focus:outline-none"
                      >
                        {[1,2,3,4,5,6,7,8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                        ))}
                        <option value="9+">9 or more</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Special Requests / Allergies">
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      placeholder="Celebrations, dietary notes, seating preferences…"
                      className="w-full bg-transparent border-b border-charcoal/25 py-3 font-serif-body text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none resize-none"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center text-[11px] tracking-ultra uppercase bg-olive text-cream px-12 py-5 hover:bg-copper transition-colors"
                  >
                    Request Reservation →
                  </button>
                  <p className="text-xs text-charcoal/50 italic">
                    We respond to reservation requests within a few hours. For
                    same-day bookings, please call us directly.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info sidebar */}
          <Reveal delay={200} className="lg:col-span-5 space-y-12">
            <div>
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-5">— Find Us</p>
              <address className="not-italic font-serif-body text-2xl md:text-3xl text-olive leading-relaxed">
                118 S Main Street<br />
                Brooksville, FL 34601
              </address>
              <div className="mt-6 space-y-2">
                <a href="tel:+13525550283" className="block font-serif-body text-lg text-charcoal/80 hover:text-copper transition-colors">
                  (352) 555-0283
                </a>
                <a href="mailto:hello@copperandvine.com" className="block font-serif-body text-lg text-charcoal/80 hover:text-copper transition-colors">
                  hello@copperandvine.com
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative aspect-[4/3] bg-olive-700 overflow-hidden grain">
              <div className="absolute inset-0 opacity-40">
                <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F5F0E8" strokeWidth="0.5" opacity="0.4" />
                    </pattern>
                  </defs>
                  <rect width="400" height="300" fill="url(#grid)" />
                  <path d="M 0 120 Q 200 100 400 140" stroke="#F5F0E8" strokeWidth="2" fill="none" opacity="0.6" />
                  <path d="M 120 0 L 140 300" stroke="#F5F0E8" strokeWidth="2" fill="none" opacity="0.6" />
                  <path d="M 280 0 L 260 300" stroke="#F5F0E8" strokeWidth="1" fill="none" opacity="0.4" />
                </svg>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-copper flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <div className="w-3 h-3 rounded-full bg-cream" />
                  </div>
                  <p className="text-[10px] tracking-ultra uppercase text-cream">
                    Copper & Vine Kitchen
                  </p>
                  <p className="text-xs text-cream/60 mt-1">118 S Main St</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-5">— Parking</p>
              <p className="font-serif-body text-lg italic text-charcoal/75 leading-relaxed">
                Free street parking along Main Street after 4pm. A municipal lot
                sits one block east on Jefferson — two minutes on foot.
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-ultra uppercase text-copper mb-5">— Private Events</p>
              <p className="font-serif-body text-lg italic text-charcoal/75 leading-relaxed">
                Our upstairs room seats twelve and can be booked for rehearsal
                dinners, birthdays, or quiet celebrations. Write to us at{" "}
                <a href="mailto:events@copperandvine.com" className="text-copper underline underline-offset-4">
                  events@copperandvine.com
                </a>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] tracking-ultra uppercase text-charcoal/60 mb-2">
        {label} {required && <span className="text-copper">*</span>}
      </span>
      {children}
    </label>
  );
}
