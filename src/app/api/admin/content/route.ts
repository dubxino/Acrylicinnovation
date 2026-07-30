import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminUser } from "@/lib/admin/auth";
import { isSameOriginRequest } from "@/lib/admin/request-security";
import { getCmsContent, saveCmsContent } from "@/lib/cms/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getAdminUser();

  if (!user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
  }

  return NextResponse.json(
    { content: await getCmsContent() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  }

  const user = await getAdminUser();

  if (!user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
  }

  try {
    const payload = await request.json();
    await saveCmsContent(payload, user.email);
    revalidatePath("/", "layout");

    return NextResponse.json(
      { ok: true, savedAt: new Date().toISOString() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to save CMS content.", error);

    const message =
      error instanceof z.ZodError
        ? (error.issues[0]?.message ?? "Please check the content fields.")
        : "The content could not be saved. Check the CMS configuration.";

    return NextResponse.json(
      { error: message },
      {
        status: error instanceof z.ZodError ? 422 : 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
