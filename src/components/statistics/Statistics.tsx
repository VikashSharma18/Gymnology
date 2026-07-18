"use client";

import { motion } from "framer-motion";
import { STATS } from "@/constants/stats";
import Counter from "./Counter";
import { fadeUpStagger, fadeUp, viewportOnce } from "@/lib/motion";

export default function Statistics() {
  return (
    <section className="relative border-y border-edge bg-panel/40 px-6 py-16">
      <motion.div
        variants={fadeUpStagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4"
      >
        {STATS.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp} className="text-center">
            <div className="font-display text-3xl font-semibold text-ice sm:text-4xl md:text-5xl">
              {stat.noAnimate ? (
                `${stat.value}${stat.suffix}`
              ) : (
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                />
              )}
            </div>
            <p className="mt-2 text-xs uppercase tracking-wider text-muted sm:text-sm">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
