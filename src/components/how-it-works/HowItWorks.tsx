"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SCALE_STEPS } from "@/constants/steps";
import Reveal from "@/components/animations/Reveal";

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.5"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative px-6 py-28 md:py-36">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          The Path to Scale
        </h2>
      </Reveal>

      <div ref={containerRef} className="relative mx-auto mt-20 max-w-2xl">
        {/* track */}
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-edge" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-ice to-violet shadow-glow"
        />

        <div className="flex flex-col gap-16">
          {SCALE_STEPS.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <Reveal delay={i * 0.05}>
                <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-ice/40 bg-obsidian font-display text-sm font-semibold text-ice shadow-glow">
                  {i + 1}
                </div>
              </Reveal>
              <Reveal delay={i * 0.05 + 0.08} className="w-full max-w-md rounded-2xl border border-edge bg-panel/60 px-8 py-7 backdrop-blur-sm">
                <h3 className="font-display text-lg font-medium text-ice">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
