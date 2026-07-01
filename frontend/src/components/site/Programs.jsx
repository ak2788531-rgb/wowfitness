import { motion } from "framer-motion";
import { PROGRAMS } from "@/lib/constants";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export default function Programs() {
  return (
    <section id="programs" className="relative section-pad bg-[#080808] border-y border-white/5">
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 03 · Programs
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
              Twelve ways to <span className="italic font-medium">show up</span> for yourself.
            </h2>
          </div>
          <p className="text-white/60 max-w-sm text-base">
            From heavy compound lifts to Zumba cardio bursts — every program is coach-led
            and progression-based.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {PROGRAMS.map((p, i) => {
            const Icon = Icons[p.icon] || Icons.Dumbbell;
            return (
              <motion.div
                key={p.title}
                data-testid={`program-card-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 6) * 0.05, duration: 0.55 }}
                className="group relative overflow-hidden rounded-2xl bg-[#0A0A0A] border border-white/10 p-6 hover:border-[#CCFF00]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#CCFF00]/0 group-hover:bg-[#CCFF00]/10 blur-3xl transition-all duration-500" />
                <div className="relative flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-[#CCFF00] group-hover:border-[#CCFF00] transition-colors">
                    <Icon className="w-5 h-5 text-[#CCFF00] group-hover:text-black transition-colors" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#CCFF00] group-hover:rotate-45 transition-all duration-300" />
                </div>
                <h3 className="mt-6 display text-xl font-semibold text-white tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
