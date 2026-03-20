"use client";

import { type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { fadeUp } from "@/app/lib/animations";

interface AnimatedRevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}

export default function AnimatedReveal({
  children,
  variants = fadeUp,
  className = "",
  delay = 0,
}: AnimatedRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      className={className}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}
