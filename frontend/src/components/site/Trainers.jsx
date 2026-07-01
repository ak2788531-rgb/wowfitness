import { motion } from "framer-motion";
import { Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { TRAINERS } from "@/lib/constants";

export default function Trainers() {
  return (
    <section
      id="trainers"
      className="relative section-pad bg-[#080808] border-y border-white/5"
    >
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 05 · Coaches
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
              Coaches who <span className="italic font-medium">actually coach.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm">
            Every trainer is certified, competition-tested, and obsessed with your progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {TRAINERS.map((t, i) => (
            <motion.article
              key={t.name}
              data-testid="trainer-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#0A0A0A]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={t.image}
                  alt={`${t.name}, ${t.role}`}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
                <div className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-bold text-white">
                  {t.experience}
                </div>
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-500">
                  <a
                    href={t.socials.instagram}
                    className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-black transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={t.socials.linkedin}
                    className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-black transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="display text-2xl font-semibold text-white tracking-tight">
                      {t.name}
                    </h3>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#CCFF00] mt-1">
                      {t.role}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#CCFF00] group-hover:rotate-45 transition-all" />
                </div>
                <p className="mt-4 text-sm text-white/60 leading-relaxed">
                  {t.specialization}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
