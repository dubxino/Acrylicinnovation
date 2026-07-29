"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MobileMenuTransition } from "@/components/animation/mobile-menu-transition";
import { mainNavigation } from "@/config/navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const focusFrame = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-haspopup="true"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((current) => !current)}
        className="flex size-11 items-center justify-center border border-neutral-300 bg-white text-neutral-950"
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <MobileMenuTransition id="mobile-navigation" isOpen={isOpen}>
        <ul className="mx-auto grid w-full max-w-7xl px-5 py-4 sm:px-8">
          {mainNavigation.map((item, index) => (
            <li
              key={item.href}
              className="border-b border-neutral-100 last:border-0"
            >
              <Link
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-base font-medium text-neutral-800"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </MobileMenuTransition>
    </div>
  );
}
