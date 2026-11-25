"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Position in a list, used to stagger items slightly. */
  index?: number;
  as?: "div" | "li" | "article";
};

const components = { div: motion.div, li: motion.li, article: motion.article };

/**
 * Fades content up once as it enters the screen.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in Providers.
 */
export function Reveal({ children, className, index = 0, as = "div" }: RevealProps) {
  const Comp = components[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: Math.min(index, 6) * 0.05 }}
    >
      {children}
    </Comp>
  );
}
