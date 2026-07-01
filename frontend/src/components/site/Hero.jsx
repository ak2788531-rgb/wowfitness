import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Play, Star, Clock, MapPin } from "lucide-react";
import { BRAND, WHATSAPP_URL, CONTACT } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-end"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwzfHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85"
          alt="Athlete lifting barbell in dark premium gym"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40" />
        <div className="absolute inset-0 grid-lines opacity-40" />
      </div>

      {/* Top badge */}
      <div className="absolute top-24 sm:top-28 left-0 right-0 z-10">
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CCFF00]" />
            </span>
            <span className="text-[11px] tracking-[0.25em] uppercase font-semibold text-white/80">
              Now Open · ISRO Layout, Bengaluru
            </span>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-x w-full pb-24 sm:pb-32 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="label-eyebrow mb-6"
        >
          <span className="h-px w-8 bg-[#CCFF00]" /> WOW Fitness Gym · {BRAND.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="display font-bold uppercase text-white text-5xl sm:text-6xl lg:text-8xl leading-[0.9] tracking-tighter text-balance max-w-5xl"
        >
          Become the{" "}
          <span className="relative inline-block">
            <span className="text-[#CCFF00] drop-shadow-[0_0_25px_rgba(204,255,0,0.35)]">
              Strongest
            </span>
          </span>{" "}
          <br className="hidden sm:block" />
          Version of{" "}
          <span className="italic font-medium text-white/90">Yourself.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-8 max-w-xl text-white/70 text-base sm:text-lg leading-relaxed"
        >
          Bengaluru&apos;s highest-rated performance gym. Expert coaches, imported equipment,
          and a community that shows up — every single day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <a
            href="#membership"
            data-testid="hero-join-now-button"
            className="btn-primary"
          >
            Join Now <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            data-testid="hero-book-trial-button"
            className="btn-secondary"
          >
            <Play className="w-4 h-4" /> Book Free Trial
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            data-testid="hero-whatsapp-button"
            className="btn-ghost !text-white/90"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Us
          </a>
        </motion.div>

        {/* Bottom stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl"
        >
          <Stat
            icon={<Star className="w-4 h-4 fill-[#CCFF00] text-[#CCFF00]" />}
            label="Google Rating"
            value={`${CONTACT.rating} / 5`}
            hint={`${CONTACT.reviewCount} reviews`}
          />
          <Stat icon={<Clock className="w-4 h-4 text-[#CCFF00]" />} label="Open Daily" value="5:30 – 22:30" hint="365 days a year" />
          <Stat label="Group Classes" value="15+" hint="per week" />
          <Stat icon={<MapPin className="w-4 h-4 text-[#CCFF00]" />} label="Location" value="ISRO Layout" hint="Bengaluru 560111" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}

function Stat({ icon, label, value, hint }) {
  return (
    <div className="bg-[#0A0A0A]/70 p-5 sm:p-6">
      <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/50 font-semibold">
        {icon}
        {label}
      </div>
      <div className="mt-2 display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
        {value}
      </div>
      <div className="text-xs text-white/40 mt-0.5">{hint}</div>
    </div>
  );
}
