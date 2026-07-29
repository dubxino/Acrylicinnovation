import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/config/site", () => ({
  siteConfig: {
    shortName: "Acrylic Innovations",
    logo: {
      enabled: true,
      src: "/brand/logo.svg",
      alt: "Acrylic Innovations logo",
      width: 188,
      height: 40,
    },
  },
}));

import { SiteLogo } from "@/components/layout/site-logo";

describe("SiteLogo", () => {
  it("preserves the header footprint and falls back to text after an image error", () => {
    const { container } = render(<SiteLogo />);
    const link = screen.getByRole("link", {
      name: "Acrylic Innovations home",
    });
    const image = screen.getByRole("img", {
      name: "Acrylic Innovations logo",
    });

    expect(link).toHaveClass("h-10", "w-[188px]");
    fireEvent.error(image);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.querySelector('[data-logo-fallback="true"]')).toHaveTextContent(
      "AcrylicInnovations",
    );
  });
});
