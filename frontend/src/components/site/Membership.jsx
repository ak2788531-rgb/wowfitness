import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { PLANS, WHATSAPP_URL } from "@/lib/constants";

export default function Membership() {
  return (
    <section id="membership" className="relative section-pad">
      <div className="container-x">
        <div className="flex flex-col items-start gap-6 mb-14 max-w-3xl">
          <p className="label-eyebrow">
            <span className="h-px w-8 bg-[#CCFF00]" /> 04 · Membership
          </p>
          <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
            Pick a plan. <span className="italic font-medium text-white/80">Start today.</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg leading-relaxed">
            Transparent pricing. No hidden fees. Freeze anytime on quarterly & above.
            Save up to <span className="text-[#CCFF00] font-semibold">33%</span> on long-term plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              data-testid="pricing-plan-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`relative rounded-3xl p-7 flex flex-col ${
                plan.highlight
                  ? "bg-gradient-to-b from-[#0A0A0A] to-[#131313] border border-[#CCFF00]/50 shadow-[0_0_40px_rgba(204,255,0,0.12)]"
                  : "bg-[#0A0A0A] border border-white/10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#CCFF00] text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full whitespace-nowrap">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}
              <div className="flex items-center justify-between">
                <h3 className="display text-xl font-semibold text-white tracking-tight">
                  {plan.name}
                </h3>
                {plan.save && (
                  <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded-full px-2 py-1">
                    {plan.save}
                  </span>
                )}
              </div>
              <p className="text-xs text-white/50 uppercase tracking-[0.2em] mt-1">
                {plan.duration}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-white/60 text-lg">₹</span>
                <span className="display text-5xl font-bold text-white tracking-tighter">
                  {plan.price}
                </span>
              </div>
              <p className="text-xs text-white/40 mt-1">
                ≈ ₹{plan.perMonth} / month · incl. taxes
              </p>

              <div className="h-px bg-white/10 my-6" />

              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.highlight ? "bg-[#CCFF00]" : "bg-white/10"
                      }`}
                    >
                      <Check
                        className={`w-2.5 h-2.5 ${
                          plan.highlight ? "text-black" : "text-white"
                        }`}
                        strokeWidth={3}
                      />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                data-testid="pricing-subscribe-button"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  plan.highlight
                    ? "bg-[#CCFF00] text-black hover:bg-[#B3E600] hover:shadow-[0_10px_30px_rgba(204,255,0,0.35)]"
                    : "bg-white/[0.06] text-white border border-white/15 hover:bg-white/[0.1] hover:border-white/25"
                }`}
              >
                Join Now <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center text-xs text-white/40 tracking-wide"
        >
          Prices editable in <code className="text-[#CCFF00]/80">/src/lib/constants.js</code> · Couples & corporate discounts available on request.
        </motion.p>
      </div>
    </section>
  );
}
