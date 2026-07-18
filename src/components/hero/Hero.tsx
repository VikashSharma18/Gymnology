"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import NodeMesh from "@/components/animations/NodeMesh";
import { ArrowRight, Sparkles } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-obsidian px-6 pt-28"
    >
      {/* ambient backdrop */}
      <div className="absolute inset-0 bg-grid-glow" />
      <NodeMesh density={54} className="opacity-70" />
      <div className="noise absolute inset-0" />

      {/* floating orb, signature motif echo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-ice/20 blur-[100px] md:h-96 md:w-96"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          variants={item}
          className="mb-8 flex items-center gap-2 rounded-full border border-edge bg-white/[0.04] px-4 py-1.5 text-xs tracking-wide text-ice backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5" />
          V2.0 NOW LIVE &middot; AI INTEGRATED
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          The Future Operating
          <br />
          <span className="bg-gradient-to-r from-ice via-ice-soft to-violet bg-clip-text text-transparent">
            System for Modern Gyms
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl text-balance text-base text-muted sm:text-lg"
        >
          Manage members, trainers, payments, attendance, and growth &mdash;
          all from one intelligent platform built to scale to a thousand gyms.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button className="group">
            Get 1 Month Free
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button variant="ghost">Book Demo</Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-6 justify-center rounded-full border border-edge">
          <motion.div
            animate={{ y: [2, 10, 2], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-ice"
          />
        </div>
      </motion.div>
    </section>
  );
}
