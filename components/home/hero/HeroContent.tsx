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
      <div className="max-w-[720px] pt-20 md:pt-24 lg:pt-28">
        {/* Eyebrow */}

        <motion.span
          variants={fadeUp}
          custom={0}
          className="block text-[12px] font-medium uppercase tracking-[0.32em] text-white/65"
        >
          Bioengineer · Builder · Researcher
        </motion.span>

        {/* Heading */}

        <motion.h1
          variants={fadeUp}
          custom={0.15}
          className="
            mt-7
            max-w-[8ch]
            font-serif
            text-[4rem]
            leading-[0.88]
            tracking-[-0.06em]
            text-white
            sm:text-[5rem]
            md:text-[6.25rem]
            lg:text-[7.25rem]
            xl:text-[8.25rem]
          "
        >
          Placeholder
        </motion.h1>

        {/* Description */}

        <motion.p
          variants={fadeUp}
          custom={0.3}
          className="
            mt-9
            max-w-[34rem]
            text-[17px]
            leading-[1.9]
            text-white/72
          "
        >
          Placeholder
        </motion.p>

        {/* Actions */}

        <motion.div
          variants={fadeUp}
          custom={0.45}
          className="mt-14 flex flex-wrap gap-4"
        >
          <button
            className="
              rounded-full
              bg-white
              px-8
              py-4
              text-sm
              font-medium
              tracking-[0.08em]
              text-neutral-900
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-2xl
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
              py-4
              text-sm
              font-medium
              tracking-[0.08em]
              text-white
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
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