import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Star, Phone } from "lucide-react";
import { NAV_LINKS, BRAND, CONTACT, CALL_URL } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        data-testid="site-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-2xl bg-black/60 border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="container-x flex items-center justify-between h-16 sm:h-20">
          <button
            data-testid="nav-logo"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 group"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#CCFF00] flex items-center justify-center overflow-hidden">
              <span className="display font-bold text-black text-sm sm:text-base tracking-tighter">
                W
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="display font-semibold text-white text-lg tracking-tight">
                WOW <span className="text-[#CCFF00]">Fitness</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/40 mt-0.5">
                ISRO Layout · BLR
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1 glass rounded-full px-2 py-1.5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                data-testid={`nav-link-${link.id}`}
                onClick={() => scrollTo(link.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  active === link.id
                    ? "text-black"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {active === link.id && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#CCFF00] rounded-full"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-white/60">
              <Star className="w-3.5 h-3.5 fill-[#CCFF00] text-[#CCFF00]" />
              <span className="font-semibold text-white">{CONTACT.rating}</span>
              <span>· {CONTACT.reviewCount}</span>
            </div>
            <a
              href={CALL_URL}
              data-testid="nav-call-button"
              className="btn-primary !px-5 !py-2.5 !text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>

          <button
            data-testid="nav-mobile-toggle"
            onClick={() => setOpen((s) => !s)}
            className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/90 backdrop-blur-2xl pt-24 px-6"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.id)}
                  data-testid={`nav-mobile-link-${link.id}`}
                  className="text-left display text-3xl font-semibold text-white/90 py-3 border-b border-white/5"
                >
                  {link.label}
                </motion.button>
              ))}
              <a
                href={CALL_URL}
                className="btn-primary mt-8 w-full !py-4"
                data-testid="nav-mobile-call"
              >
                <Phone className="w-4 h-4" />
                Call {CONTACT.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
