"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";

function TextLogo({ inverse }: { inverse: boolean }) {
  return (
    <span className="flex items-center gap-3" data-logo-fallback="true">
      <span
        aria-hidden="true"
        className="relative block size-8 border border-accent bg-accent-soft/70"
      >
        <span className="absolute -right-1.5 -top-1.5 size-4 border border-accent bg-white/60" />
      </span>
      <span
        className={`text-sm font-semibold uppercase leading-[1.05] tracking-[0.04em] ${
          inverse ? "text-white" : "text-neutral-950"
        }`}
      >
        Acrylic
        <span
          className={`block font-normal tracking-[0.12em] ${
            inverse ? "text-neutral-400" : "text-neutral-600"
          }`}
        >
          Innovations
        </span>
      </span>
    </span>
  );
}

export function SiteLogo({ inverse = false }: { inverse?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = siteConfig.logo.enabled && !imageFailed;

  return (
    <Link
      href="/"
      className="flex h-10 w-[188px] items-center"
      aria-label={`${siteConfig.shortName} home`}
    >
      {showImage ? (
        <Image
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt}
          width={siteConfig.logo.width}
          height={siteConfig.logo.height}
          className="h-10 w-auto object-contain object-left"
          preload
          onError={() => setImageFailed(true)}
        />
      ) : (
        <TextLogo inverse={inverse} />
      )}
    </Link>
  );
}
