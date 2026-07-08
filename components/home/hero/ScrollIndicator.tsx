"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 1.2,
        duration: 0.8,
      }}
      className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">
          Scroll
        </span>

        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.2,
            ease: "easeInOut",
          }}
          className="h-8 w-px bg-white/50"
        />
      </div>
    </motion.div>
  );
}