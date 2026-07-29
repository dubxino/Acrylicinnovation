import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { Container } from "@/components/ui/container";
import { getAdminUser } from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website editor sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await getAdminUser()) {
    redirect("/admin");
  }

  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-md border border-line bg-white p-7 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">
            Private access
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-neutral-950">
            Website editor
          </h1>
          <p className="mt-4 text-sm leading-7 text-neutral-600">
            Sign in with an authorized Acrylic Innovations account to update
            the website.
          </p>
          <AdminLoginForm />
        </div>
      </Container>
    </section>
  );
}
