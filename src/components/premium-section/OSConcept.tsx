"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { OS_HIGHLIGHTS } from "@/constants/osConcept";
import Reveal from "@/components/animations/Reveal";
import { fadeUpStagger, fadeUp, viewportOnce } from "@/lib/motion";
import OSGraph from "./OSGraph";

export default function OSConcept() {
  return (
    <section id="os-concept" className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              The OS for
              <br />
              <span className="text-ice">Physical Excellence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-muted">
              Gymnology isn&apos;t just a database &mdash; it&apos;s a connected
              neural network for your business operations. Every module talks
              to the other to ensure zero friction.
            </p>
          </Reveal>

          <motion.ul
            variants={fadeUpStagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8 flex flex-col gap-3"
          >
            {OS_HIGHLIGHTS.map((item) => (
              <motion.li key={item} variants={fadeUp} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ice-dim">
                  <Check className="h-3 w-3 text-ice" strokeWidth={3} />
                </span>
                <span className="text-sm font-medium text-ink">{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <OSGraph />
      </div>
    </section>
  );
}
