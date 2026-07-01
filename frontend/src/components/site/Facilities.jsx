import { motion } from "framer-motion";
import {
  Snowflake,
  Car,
  Lock,
  Waves,
  Flame,
  Droplet,
  ShowerHead,
  Music4,
  HeartPulse,
  Dumbbell,
  Weight,
  UserRound,
} from "lucide-react";
import { FACILITIES } from "@/lib/constants";

const ICONS = {
  "Air Conditioned Gym": Snowflake,
  "Free Parking": Car,
  "Locker Facility": Lock,
  "Steam Room": Waves,
  Sauna: Flame,
  "RO Drinking Water": Droplet,
  Shower: ShowerHead,
  "Premium Music System": Music4,
  "Cardio Machines": HeartPulse,
  "Strength Machines": Dumbbell,
  "Free Weights": Weight,
  "Women-Only Slots": UserRound,
};

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="relative section-pad bg-[#080808] border-y border-white/5"
    >
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 09 · Facilities
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
              Everything you need. <br />
              <span className="italic font-medium">Nothing you don&apos;t.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
          {FACILITIES.map((f, i) => {
            const Icon = ICONS[f] || Dumbbell;
            return (
              <motion.div
                key={f}
                data-testid={`facility-${f.toLowerCase().replace(/\s+/g, "-")}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.05, duration: 0.5 }}
                className="glass rounded-2xl p-5 flex flex-col gap-4 hover:border-[#CCFF00]/30 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-[#CCFF00] group-hover:border-[#CCFF00] transition-colors">
                  <Icon className="w-4 h-4 text-[#CCFF00] group-hover:text-black transition-colors" />
                </div>
                <div className="text-sm font-medium text-white/90 leading-snug">
                  {f}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
