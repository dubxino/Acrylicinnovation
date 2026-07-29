"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/animation/use-hydrated-reduced-motion";

type MobileMenuTransitionProps = {
  children: ReactNode;
  id: string;
  isOpen: boolean;
};

export function MobileMenuTransition({
  children,
  id,
  isOpen,
}: MobileMenuTransitionProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.nav
          id={id}
          aria-label="Mobile navigation"
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
          }
          animate={{ opacity: 1, height: "auto" }}
          exit={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-x-0 top-full overflow-hidden border-b border-neutral-200 bg-white shadow-xl"
          data-motion-decorative="true"
        >
          {children}
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
