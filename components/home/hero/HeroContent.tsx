"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function HeroContent() {
  return (
    <motion.div
      className="flex h-full w-full items-center"
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-[640px] pt-24 md:pt-32 lg:pt-40">
        {/* Eyebrow */}

        <span className="block text-sm font-medium uppercase tracking-[0.28em] text-white/70">
          Placeholder
        </span>

        {/* Heading */}

        <motion.h1
          variants={fadeUp}
          custom={0.15}
          className="
            mt-6
            max-w-[8ch]
            font-serif
            text-6xl
            font-light
            leading-[0.88]
            tracking-[-0.06em]
            text-white
            sm:text-7xl
            md:text-8xl
            lg:text-[7rem]
            xl:text-[8rem]
          "
        >
          Placeholder
        </motion.h1>

        {/* Description */}

        <motion.p
          variants={fadeUp}
          custom={0.3}
          className="
            mt-10
            max-w-[32rem]
            text-base
            leading-9
            text-white/80
            lg:text-lg
          "
        >
          Placeholder
        </motion.p>

        {/* Actions */}

        <motion.div
          variants={fadeUp}
          custom={0.45}
          className="mt-14 flex flex-wrap gap-5"
        >
          <button
            className="
              rounded-full
              bg-white
              px-8
              py-3.5
              text-sm
              font-medium
              tracking-[0.08em]
              text-neutral-900
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-neutral-100
            "
          >
            Placeholder
          </button>

          <button
            className="
              rounded-full
              border
              border-white/20
              bg-white/5
              px-8
              py-3.5
              text-sm
              font-medium
              tracking-[0.08em]
              text-white
              backdrop-blur-md
              transition-all
              duration-300
              hover:bg-white/10
            "
          >
            Placeholder
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}