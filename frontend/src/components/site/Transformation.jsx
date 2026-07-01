import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TRANSFORMATIONS } from "@/lib/constants";

export default function Transformation() {
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(50); // slider position %
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const current = TRANSFORMATIONS[index];

  const onMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  const next = () => {
    setIndex((i) => (i + 1) % TRANSFORMATIONS.length);
    setPos(50);
  };
  const prev = () => {
    setIndex((i) => (i - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
    setPos(50);
  };

  return (
    <section id="transformations" className="relative section-pad">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="label-eyebrow mb-4">
              <span className="h-px w-8 bg-[#CCFF00]" /> 06 · Transformations
            </p>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.02] tracking-tight text-balance">
              Real people. <br />
              <span className="italic font-medium">Real results.</span>
            </h2>
            <p className="mt-6 text-white/60 text-base sm:text-lg leading-relaxed max-w-md">
              Drag the slider to see the before/after. These are members like you — same
              busy lives, same starting points.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                data-testid="transformation-prev"
                onClick={prev}
                aria-label="Previous transformation"
                className="w-12 h-12 rounded-full glass hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                data-testid="transformation-next"
                onClick={next}
                aria-label="Next transformation"
                className="w-12 h-12 rounded-full glass hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="ml-2 flex items-center gap-2">
                {TRANSFORMATIONS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all ${
                      i === index ? "w-8 bg-[#CCFF00]" : "w-4 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-10 glass rounded-2xl p-6"
            >
              <Quote className="w-6 h-6 text-[#CCFF00]" />
              <p className="mt-3 text-white/80 leading-relaxed italic">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold">{current.name}</div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-[#CCFF00] mt-0.5">
                    {current.result}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              key={`slider-${current.name}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              ref={containerRef}
              onMouseDown={(e) => {
                dragging.current = true;
                onMove(e.clientX);
              }}
              onMouseUp={() => (dragging.current = false)}
              onMouseLeave={() => (dragging.current = false)}
              onMouseMove={(e) => dragging.current && onMove(e.clientX)}
              onTouchStart={(e) => {
                dragging.current = true;
                onMove(e.touches[0].clientX);
              }}
              onTouchEnd={() => (dragging.current = false)}
              onTouchMove={(e) => dragging.current && onMove(e.touches[0].clientX)}
              data-testid="transformation-slider"
              className="relative aspect-[4/5] sm:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 select-none cursor-ew-resize"
            >
              {/* After image (base) */}
              <img
                src={current.after}
                alt="After transformation"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 z-10 glass rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-bold text-[#CCFF00]">
                After
              </div>

              {/* Before image (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              >
                <img
                  src={current.before}
                  alt="Before transformation"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 z-10 glass rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-bold text-white">
                  Before
                </div>
              </div>

              {/* Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#CCFF00] pointer-events-none"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -left-5 w-10 h-10 rounded-full bg-[#CCFF00] shadow-[0_0_30px_rgba(204,255,0,0.6)] flex items-center justify-center">
                  <ChevronLeft className="w-3.5 h-3.5 text-black -mr-0.5" />
                  <ChevronRight className="w-3.5 h-3.5 text-black -ml-0.5" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
