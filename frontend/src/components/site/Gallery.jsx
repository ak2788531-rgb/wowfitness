import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY } from "@/lib/constants";

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i + 1) % GALLERY.length);
      if (e.key === "ArrowLeft")
        setOpenIndex((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  return (
    <section
      id="gallery"
      className="relative section-pad bg-[#080808] border-y border-white/5"
    >
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 07 · Gallery
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.02] text-balance">
              Inside the <span className="italic font-medium">gym floor.</span>
            </h2>
          </div>
          <p className="text-white/60 max-w-sm">
            Modern imported equipment, spacious cardio zone, and an atmosphere that pushes you.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {GALLERY.map((img, i) => (
            <motion.button
              key={i}
              data-testid={`gallery-item-${i}`}
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 6) * 0.06, duration: 0.5 }}
              className="group block w-full break-inside-avoid rounded-2xl overflow-hidden border border-white/10 relative"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                {img.alt}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setOpenIndex(null)}
            data-testid="gallery-lightbox"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex(null);
              }}
              data-testid="gallery-close"
              className="absolute top-6 right-6 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex((i) => (i - 1 + GALLERY.length) % GALLERY.length);
              }}
              className="absolute left-4 sm:left-8 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-white/10"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex((i) => (i + 1) % GALLERY.length);
              }}
              className="absolute right-4 sm:right-8 w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:bg-white/10"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <motion.img
              key={openIndex}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={GALLERY[openIndex].url}
              alt={GALLERY[openIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[92vw] max-h-[85vh] object-contain rounded-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
