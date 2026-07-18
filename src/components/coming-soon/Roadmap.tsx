"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ROADMAP_ITEMS } from "@/constants/roadmap";
import Reveal from "@/components/animations/Reveal";
import { fadeUpStagger, fadeUp, viewportOnce } from "@/lib/motion";

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative px-6 pb-28 md:pb-36">
      <Reveal className="mx-auto max-w-4xl rounded-3xl border border-edge bg-panel/50 px-8 py-16 text-center backdrop-blur-sm md:px-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          The Roadmap
        </h2>

        <motion.div
          variants={fadeUpStagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3"
        >
          {ROADMAP_ITEMS.map((item) => {
            const Icon = (Icons as unknown as Record<string, LucideIcon>)[item.icon] ?? Icons.Sparkles;
            return (
              <motion.div key={item.title} variants={fadeUp} className="flex flex-col items-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-ice/25 bg-ice-dim">
                  <Icon className="h-5 w-5 text-ice" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-base font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </Reveal>
    </section>
  );
}
