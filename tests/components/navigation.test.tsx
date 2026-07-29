import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/layout/header";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { mainNavigation } from "@/config/navigation";

describe("navigation", () => {
  it("renders every primary route with meaningful link names", () => {
    render(<Header />);
    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });

    for (const item of mainNavigation) {
      expect(
        within(navigation).getByRole("link", { name: item.label }),
      ).toHaveAttribute("href", item.href);
    }
    expect(
      within(navigation).getByRole("link", { name: "Request a Quote" }),
    ).toHaveAttribute("href", "/contact");
  });

  it("opens the mobile menu, focuses its first link, and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(<MobileNavigation />);
    const trigger = screen.getByRole("button", {
      name: "Open navigation menu",
    });

    await user.click(trigger);

    const mobileNavigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => {
      expect(
        within(mobileNavigation).getByRole("link", { name: "Home" }),
      ).toHaveFocus();
    });

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
