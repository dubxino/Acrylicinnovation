"use client";

import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/animation/use-hydrated-reduced-motion";

type ImageRevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  hoverScale?: number;
  trigger?: "mount" | "viewport";
};

export function ImageReveal({
  children,
  className = "",
  delay = 0,
  hoverScale = 1,
  trigger = "viewport",
  ...props
}: ImageRevealProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const hidden = shouldReduceMotion
    ? false
    : { opacity: 0, scale: 1.03, y: 12 };
  const visible = { opacity: 1, scale: 1, y: 0 };

  return (
    <div className={className}>
      <motion.div
        initial={hidden}
        animate={trigger === "mount" ? visible : undefined}
        whileInView={trigger === "viewport" ? visible : undefined}
        whileHover={
          shouldReduceMotion || hoverScale === 1
            ? undefined
            : { scale: hoverScale }
        }
        viewport={
          trigger === "viewport" ? { once: true, amount: 0.2 } : undefined
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        data-motion-decorative="true"
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}
