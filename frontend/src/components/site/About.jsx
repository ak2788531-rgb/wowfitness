import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WHY_US } from "@/lib/constants";
import * as Icons from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative section-pad">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="label-eyebrow mb-5"
            >
              <span className="h-px w-8 bg-[#CCFF00]" /> 01 · About
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.02] tracking-tight text-balance"
            >
              A <span className="italic font-medium">performance lab</span> in the heart of ISRO Layout.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed max-w-lg"
            >
              WOW Fitness is one of Bengaluru&apos;s highest-rated gyms — built for people who
              are serious about their goals but tired of cookie-cutter gyms. Certified coaches,
              modern imported equipment, group classes, and personalized programs, all in one
              motivating environment.
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-6">
              <Metric value="10K+" label="Members Trained" />
              <Metric value="4.8★" label="Google Rating" />
              <Metric value="15+" label="Weekly Classes" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] noise"
            >
              <img
                src="https://images.unsplash.com/photo-1689877020200-403d8542d95d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHw0fHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85"
                alt="WOW Fitness gym floor with modern equipment"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white/60">
                    Est. Bengaluru
                  </div>
                  <div className="display text-2xl sm:text-3xl font-semibold text-white mt-1">
                    Built for real results.
                  </div>
                </div>
                <a
                  href="#membership"
                  data-testid="about-join-cta"
                  className="w-12 h-12 rounded-full bg-[#CCFF00] flex items-center justify-center hover:scale-105 transition-transform"
                  aria-label="Join now"
                >
                  <ArrowUpRight className="w-5 h-5 text-black" />
                </a>
              </div>
            </motion.div>

            <div id="why" className="mt-10">
              <p className="label-eyebrow mb-5">02 · Why Choose Us</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WHY_US.map((w, i) => {
                  const Icon = Icons[w.icon] || Icons.CheckCircle2;
                  return (
                    <motion.div
                      key={w.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.5 }}
                      className="glass rounded-2xl p-4 flex items-center gap-3 hover:border-white/20 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#CCFF00]" />
                      </div>
                      <div className="text-sm font-medium text-white/90">
                        {w.title}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }) {
  return (
    <div>
      <div className="display text-3xl sm:text-4xl font-semibold text-[#CCFF00]">
        {value}
      </div>
      <div className="text-xs tracking-[0.2em] uppercase text-white/50 mt-1">
        {label}
      </div>
    </div>
  );
}
