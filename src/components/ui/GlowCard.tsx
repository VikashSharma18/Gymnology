"use client";

import { ReactNode, useRef, useState } from "react";
import { cn } from "@/utils/cn";

export default function GlowCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <Tag
      // @ts-expect-error polymorphic ref target
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-edge bg-panel/60 p-8 backdrop-blur-sm transition-colors duration-300 hover:border-ice/30",
        className
      )}
      style={{
        // @ts-expect-error css var
        "--x": `${pos.x}%`,
        "--y": `${pos.y}%`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--x) var(--y), rgba(94,200,255,0.12), transparent 70%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
