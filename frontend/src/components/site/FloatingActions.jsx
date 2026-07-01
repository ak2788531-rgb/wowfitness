import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { WHATSAPP_URL, CALL_URL } from "@/lib/constants";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Left side to avoid overlap with Emergent badge on right */}
      <div className="fixed left-4 sm:left-6 bottom-4 sm:bottom-6 z-50 flex flex-col gap-3">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="floating-whatsapp-button"
          aria-label="Chat on WhatsApp"
          className="group relative w-14 h-14 rounded-full bg-[#25D366] shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
          <MessageCircle className="w-6 h-6 text-white relative z-10" strokeWidth={2.2} />
          <span className="absolute right-full mr-3 whitespace-nowrap bg-black/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity hidden sm:block">
            WhatsApp Us
          </span>
        </a>

        <a
          href={CALL_URL}
          data-testid="floating-call-button"
          aria-label="Call WOW Fitness"
          className="group relative w-14 h-14 rounded-full bg-[#CCFF00] shadow-[0_10px_30px_rgba(204,255,0,0.4)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Phone className="w-5 h-5 text-black" strokeWidth={2.4} />
          <span className="absolute right-full mr-3 whitespace-nowrap bg-black/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity hidden sm:block">
            Call Now
          </span>
        </a>

        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="back-to-top-button"
              aria-label="Back to top"
              className="w-12 h-12 rounded-full glass-strong flex items-center justify-center text-white hover:bg-white/10 hover:border-white/30 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
