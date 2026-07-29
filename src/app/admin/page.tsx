import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ContentEditor } from "@/components/admin/content-editor";
import { Container } from "@/components/ui/container";
import { getAdminUser } from "@/lib/admin/auth";
import { getCmsContent } from "@/lib/cms/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website editor",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const user = await getAdminUser();

  if (!user) {
    redirect("/admin/login");
  }

  const content = await getCmsContent();

  return (
    <section className="bg-background py-12 sm:py-16">
      <Container>
        <ContentEditor initialContent={content} editorEmail={user.email} />
      </Container>
    </section>
  );
}
