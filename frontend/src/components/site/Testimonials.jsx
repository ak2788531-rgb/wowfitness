import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, CONTACT } from "@/lib/constants";

export default function Testimonials() {
  // duplicate rows for infinite scroll effect (CSS marquee)
  const col1 = TESTIMONIALS.filter((_, i) => i % 3 === 0);
  const col2 = TESTIMONIALS.filter((_, i) => i % 3 === 1);
  const col3 = TESTIMONIALS.filter((_, i) => i % 3 === 2);

  return (
    <section id="testimonials" className="relative section-pad overflow-hidden">
      <div className="container-x">
        <div className="flex flex-col items-start gap-6 mb-12 max-w-3xl">
          <p className="label-eyebrow">
            <span className="h-px w-8 bg-[#CCFF00]" /> 08 · Testimonials
          </p>
          <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
            Loved by <span className="italic font-medium">{CONTACT.reviewCount}</span> members.
          </h2>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#CCFF00] text-[#CCFF00]" />
              ))}
            </div>
            <span className="display text-2xl font-semibold text-white">
              {CONTACT.rating}
            </span>
            <span className="text-white/50 text-sm">on Google</span>
          </div>
        </div>
      </div>

      {/* Three vertical marquee columns on desktop, single column mobile */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050505] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] to-transparent z-10" />
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-h-[720px] overflow-hidden">
            <Column items={col1} direction="up" />
            <Column items={col2} direction="down" className="hidden md:flex" />
            <Column items={col3} direction="up" className="hidden md:flex" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Column({ items, direction = "up", className = "" }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div className={`relative flex flex-col ${className}`}>
      <motion.div
        animate={{ y: direction === "up" ? ["0%", "-33.33%"] : ["-33.33%", "0%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        className="flex flex-col gap-5"
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </motion.div>
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div
      data-testid="testimonial-card"
      className="rounded-2xl bg-[#0A0A0A] border border-white/10 p-6 hover:border-white/20 transition-colors"
    >
      <Quote className="w-5 h-5 text-[#CCFF00]/70" />
      <p className="mt-3 text-white/80 text-sm leading-relaxed">{t.text}</p>
      <div className="mt-5 pt-5 border-t border-white/5 flex items-center justify-between">
        <div>
          <div className="text-white font-semibold text-sm">{t.name}</div>
          <div className="text-xs text-white/50 mt-0.5">{t.role}</div>
        </div>
        <div className="flex">
          {[...Array(t.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[#CCFF00] text-[#CCFF00]" />
          ))}
        </div>
      </div>
    </div>
  );
}
