"use client";

import { ButtonHTMLAttributes, ReactNode, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  children,
  className,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-[transform,box-shadow] duration-300 ease-out",
        variant === "primary" &&
          "bg-ice text-obsidian shadow-glow hover:shadow-glow-lg",
        variant === "ghost" &&
          "border border-edge bg-white/[0.03] text-ink backdrop-blur hover:border-ice/40 hover:bg-white/[0.06]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
