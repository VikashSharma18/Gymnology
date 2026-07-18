"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import GlowCard from "@/components/ui/GlowCard";
import { fadeUp } from "@/lib/motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[icon] ?? Icons.Sparkles;

  return (
    <motion.div variants={fadeUp}>
      <GlowCard className="h-full">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-ice/20 bg-ice-dim">
          <Icon className="h-5 w-5 text-ice" strokeWidth={1.75} />
        </div>
        <h3 className="font-display text-lg font-medium text-ink">{title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
      </GlowCard>
    </motion.div>
  );
}
