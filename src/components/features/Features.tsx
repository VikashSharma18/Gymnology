"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/constants/features";
import FeatureCard from "./FeatureCard";
import Reveal from "@/components/animations/Reveal";
import { fadeUpStagger, viewportOnce } from "@/lib/motion";

export default function Features() {
  return (
    <section id="features" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Engineered for Performance
          </h2>
          <p className="mt-4 text-muted">
            The most comprehensive feature set in the industry.
          </p>
        </Reveal>

        <motion.div
          variants={fadeUpStagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
