import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import React from "react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
});

if (typeof window !== "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  window.requestAnimationFrame = (callback: FrameRequestCallback) => {
    callback(0);
    return 1;
  };
  window.cancelAnimationFrame = vi.fn();
}

const motionOnlyProps = new Set([
  "animate",
  "exit",
  "initial",
  "layout",
  "transition",
  "variants",
  "viewport",
  "whileHover",
  "whileInView",
]);

type MockMotionProps = {
  children?: React.ReactNode;
  [property: string]: unknown;
};

vi.mock("motion/react", () => {
  const componentCache = new Map<string, React.ElementType>();
  const motion = new Proxy(
    {},
    {
      get: (_target, tag: string) => {
        if (!componentCache.has(tag)) {
          const MotionElement = React.forwardRef<
            HTMLElement,
            MockMotionProps
          >(({ children, ...props }, ref) => {
            const htmlProps = Object.fromEntries(
              Object.entries(props).filter(
                ([property]) => !motionOnlyProps.has(property),
              ),
            );
            return React.createElement(
              tag,
              { ...htmlProps, ref },
              children as React.ReactNode,
            );
          });
          MotionElement.displayName = `MockMotion(${tag})`;
          componentCache.set(
            tag,
            MotionElement,
          );
        }
        return componentCache.get(tag);
      },
    },
  );

  return {
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    motion,
    useReducedMotion: () => false,
  };
});
