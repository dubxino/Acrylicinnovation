import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/forms/enquiry-form";

const navigation = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/contact",
  useRouter: () => ({ push: navigation.push }),
}));

async function completeValidForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/Full name/i), "Aman Shah");
  await user.type(screen.getByLabelText(/Email/i), "aman@example.com");
  await user.type(screen.getByLabelText(/Phone number/i), "+971 50 123 4567");
  await user.selectOptions(
    screen.getByLabelText(/Required service/i),
    "signage-solutions",
  );
  await user.type(
    screen.getByLabelText(/Project description/i),
    "We need a custom acrylic reception sign.",
  );
  await user.click(screen.getByLabelText(/I agree that Acrylic Innovations/i));
  return user;
}

describe("EnquiryForm", () => {
  beforeEach(() => {
    navigation.push.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("summarizes validation errors and does not submit invalid input", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<EnquiryForm />);

    await user.click(screen.getByRole("button", { name: "Send Enquiry" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/highlighted fields/i);
    expect(screen.getByLabelText(/Full name/i)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits a normalized payload and redirects with the returned reference", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true, reference: "ENQ-123" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<EnquiryForm />);
    const user = await completeValidForm();

    await user.click(screen.getByRole("button", { name: "Send Enquiry" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const request = fetchMock.mock.calls[0]?.[1] as RequestInit;
    const body = JSON.parse(String(request.body)) as Record<string, unknown>;
    expect(body).toMatchObject({
      name: "Aman Shah",
      email: "aman@example.com",
      service: "signage-solutions",
      sourcePage: "/contact",
      consent: true,
    });
    expect(body).not.toHaveProperty("recipient");
    expect(body).not.toHaveProperty("subject");
    await waitFor(() => {
      expect(navigation.push).toHaveBeenCalledWith("/thank-you?ref=ENQ-123");
    });
  });

  it("shows the safe server error and focuses the rejected field", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        ok: false,
        code: "INVALID_REQUEST",
        message: "Check the highlighted fields and try again.",
        fieldErrors: {
          email: ["Enter a valid business email address."],
        },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<EnquiryForm />);
    const user = await completeValidForm();

    await user.click(screen.getByRole("button", { name: "Send Enquiry" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Check the highlighted fields and try again.",
    );
    expect(screen.getByLabelText(/Email/i)).toHaveFocus();
    expect(navigation.push).not.toHaveBeenCalled();
  });

  it("prevents duplicate submissions while the first request is pending", async () => {
    let resolveRequest:
      | ((value: {
          ok: true;
          json: () => Promise<{ ok: true; reference: string }>;
        }) => void)
      | undefined;
    const pendingRequest = new Promise<{
      ok: true;
      json: () => Promise<{ ok: true; reference: string }>;
    }>((resolve) => {
      resolveRequest = resolve;
    });
    const fetchMock = vi.fn().mockReturnValue(pendingRequest);
    vi.stubGlobal("fetch", fetchMock);
    render(<EnquiryForm />);
    const user = await completeValidForm();
    const button = screen.getByRole("button", { name: "Send Enquiry" });

    await user.dblClick(button);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(button).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Submitting your enquiry. Please wait.",
    );

    resolveRequest?.({
      ok: true,
      json: async () => ({ ok: true, reference: "ENQ-LOCKED" }),
    });
    await waitFor(() => {
      expect(navigation.push).toHaveBeenCalledWith(
        "/thank-you?ref=ENQ-LOCKED",
      );
    });
  });
});
