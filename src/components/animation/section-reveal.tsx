"use client";

import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/animation/use-hydrated-reduced-motion";

type SectionRevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  distance?: number;
};

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  distance = 20,
  ...props
}: SectionRevealProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: distance }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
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
