import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[999] bg-[#050505] flex items-center justify-center"
          data-testid="page-loader"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="display text-5xl sm:text-7xl font-bold text-white tracking-tighter uppercase"
            >
              WOW
              <span className="text-[#CCFF00]">.</span>
            </motion.div>
            <div className="w-40 h-0.5 bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="h-full bg-[#CCFF00]"
              />
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-white/40">
              Loading Experience
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
