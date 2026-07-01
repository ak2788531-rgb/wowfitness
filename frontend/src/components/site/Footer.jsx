import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import {
  NAV_LINKS,
  BRAND,
  CONTACT,
  WHATSAPP_URL,
  CALL_URL,
  PROGRAMS,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = NAV_LINKS.filter((l) => l.id !== "home");

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      <div className="container-x">
        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-[#CCFF00]/30 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#131a00] p-8 lg:p-12 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#CCFF00]/15 blur-3xl" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight text-balance leading-tight">
                Ready to <span className="text-[#CCFF00]">transform?</span>
                <br />
                Your first session is on us.
              </h3>
              <p className="mt-4 text-white/60 max-w-md">
                Walk in for a free trial, meet the coaches, tour the facility. No pressure, no gimmicks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-primary" data-testid="footer-cta-whatsapp">
                <MessageCircle className="w-4 h-4" /> Book Free Trial
              </a>
              <a href={CALL_URL} className="btn-secondary" data-testid="footer-cta-call">
                <Phone className="w-4 h-4" /> {CONTACT.phone}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Big brand mark */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#CCFF00] flex items-center justify-center">
                <span className="display font-bold text-black tracking-tighter">W</span>
              </div>
              <span className="display text-2xl font-semibold text-white">
                WOW <span className="text-[#CCFF00]">Fitness</span>
              </span>
            </div>
            <p className="mt-5 text-white/60 leading-relaxed max-w-sm">
              {BRAND.tagline} Bengaluru&apos;s premium performance gym in the heart of ISRO Layout.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink icon={<Instagram className="w-4 h-4" />} label="Instagram" />
              <SocialLink icon={<Facebook className="w-4 h-4" />} label="Facebook" />
              <SocialLink icon={<Youtube className="w-4 h-4" />} label="YouTube" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] tracking-[0.25em] uppercase font-bold text-white/50 mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    data-testid={`footer-link-${link.id}`}
                    className="text-sm text-white/70 hover:text-[#CCFF00] transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] tracking-[0.25em] uppercase font-bold text-white/50 mb-4">
              Programs
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {PROGRAMS.slice(0, 8).map((p) => (
                <li key={p.title}>
                  <a
                    href="#programs"
                    className="text-sm text-white/70 hover:text-[#CCFF00] transition-colors"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] tracking-[0.25em] uppercase font-bold text-white/50 mb-4">
              Contact
            </h4>
            <address className="not-italic text-sm text-white/70 leading-relaxed">
              {CONTACT.addressLines.map((l, i) => (
                <span key={i}>
                  {l}
                  <br />
                </span>
              ))}
              <br />
              <a href={CALL_URL} className="hover:text-[#CCFF00] transition-colors">
                {CONTACT.phone}
              </a>
            </address>
          </div>
        </div>

        <div className="divider-line mt-16" />

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/40">
          <div>
            © {year} {BRAND.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Crafted in Bengaluru</span>
            <span className="hidden sm:inline">·</span>
            <span>{CONTACT.timings}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, label }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all"
    >
      {icon}
    </a>
  );
}
