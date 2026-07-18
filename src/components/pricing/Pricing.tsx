"use client";

import { motion } from "framer-motion";
import { PRICING_TIERS } from "@/constants/pricing";
import PricingCard from "./PricingCard";
import Reveal from "@/components/animations/Reveal";
import { fadeUpStagger, viewportOnce } from "@/lib/motion";

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-28 md:py-36">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Transparent Intelligence
        </h2>
        <p className="mt-4 text-muted">
          Choose the tier that fits your growth ambitions.
        </p>
      </Reveal>

      <motion.div
        variants={fadeUpStagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3"
      >
        {PRICING_TIERS.map((tier) => (
          <PricingCard key={tier.id} tier={tier} />
        ))}
      </motion.div>
    </section>
  );
}
