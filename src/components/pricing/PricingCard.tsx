"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";
import Button from "@/components/ui/Button";
import { fadeUp } from "@/lib/motion";
import type { PRICING_TIERS } from "@/constants/pricing";

type Tier = (typeof PRICING_TIERS)[number];

export default function PricingCard({ tier }: { tier: Tier }) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "relative flex flex-col rounded-3xl border p-8",
        tier.featured
          ? "border-ice/40 bg-panel shadow-glow-lg md:-translate-y-4"
          : "border-edge bg-panel/40"
      )}
    >
      {"badge" in tier && tier.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-ice px-4 py-1 text-xs font-semibold uppercase tracking-wide text-obsidian">
          {tier.badge}
        </span>
      )}

      <span className="text-xs font-medium uppercase tracking-widest text-muted">
        {tier.name}
      </span>

      <div className="mt-4 flex items-end gap-1">
        <span className="font-display text-4xl font-semibold text-ink">
          {tier.price}
        </span>
        {tier.period && <span className="pb-1 text-sm text-muted">{tier.period}</span>}
      </div>

      <ul className="mt-8 flex flex-1 flex-col gap-3.5">
        {tier.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm text-ink/90">
            <Check className="h-4 w-4 shrink-0 text-ice" strokeWidth={2.5} />
            {f}
          </li>
        ))}
      </ul>

      <Button
        variant={tier.featured ? "primary" : "ghost"}
        className="mt-8 w-full"
      >
        {tier.cta}
      </Button>
    </motion.div>
  );
}
