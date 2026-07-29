"use client";

import { motion } from "motion/react";
import type { HTMLMotionProps, Variants } from "motion/react";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/animation/use-hydrated-reduced-motion";

type StaggerContainerProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "viewport";
};

type StaggerItemProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
};

export function StaggerContainer({
  children,
  className = "",
  delay = 0,
  stagger = 0.07,
  trigger = "viewport",
  ...props
}: StaggerContainerProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const visible = {
    transition: {
      delayChildren: shouldReduceMotion ? 0 : delay,
      staggerChildren: shouldReduceMotion ? 0 : stagger,
    },
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      animate={trigger === "mount" ? "visible" : undefined}
      whileInView={trigger === "viewport" ? "visible" : undefined}
      viewport={trigger === "viewport" ? { once: true, amount: 0.15 } : undefined}
      variants={{ hidden: {}, visible }}
      className={className}
      data-motion-decorative="true"
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  ...props
}: StaggerItemProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const variants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      };

  return (
    <motion.div
      variants={variants}
      className={className}
      data-motion-decorative="true"
      {...props}
    >
      {children}
    </motion.div>
  );
}
