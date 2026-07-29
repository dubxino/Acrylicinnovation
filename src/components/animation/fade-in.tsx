"use client";

import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/animation/use-hydrated-reduced-motion";

type FadeInProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  duration = 0.45,
  y = 8,
  ...props
}: FadeInProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      data-motion-decorative="true"
      {...props}
    >
      {children}
    </motion.div>
  );
}
