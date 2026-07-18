"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { OS_NODES, OS_EDGES } from "@/constants/osConcept";

export default function OSGraph() {
  const getNode = (id: string) => OS_NODES.find((n) => n.id === id)!;

  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        {OS_EDGES.map(([from, to], i) => {
          const a = getNode(from);
          const b = getNode(to);
          return (
            <motion.line
              key={`${from}-${to}`}
              x1={`${a.x}%`}
              y1={`${a.y}%`}
              x2={`${b.x}%`}
              y2={`${b.y}%`}
              stroke="rgba(94,200,255,0.35)"
              strokeWidth={1}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.2, ease: "easeInOut" }}
            />
          );
        })}
      </svg>

      {OS_NODES.map((node, i) => {
        const Icon = (Icons as unknown as Record<string, LucideIcon>)[node.icon] ?? Icons.Circle;
        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ice/30 bg-panel/80 shadow-glow backdrop-blur-md"
            >
              <Icon className="h-6 w-6 text-ice" strokeWidth={1.75} />
            </motion.div>
            <span className="text-xs font-medium uppercase tracking-wide text-muted">
              {node.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
