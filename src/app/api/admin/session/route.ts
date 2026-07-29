import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  deleteAdminSession,
} from "@/lib/admin/auth";
import {
  checkAdminLoginRateLimit,
  clearAdminLoginRateLimit,
  getAdminLoginRateLimitKey,
} from "@/lib/admin/login-rate-limit";
import { isSameOriginRequest } from "@/lib/admin/request-security";

export const dynamic = "force-dynamic";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(256),
});

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  }

  try {
    const credentials = loginSchema.parse(await request.json());
    const rateLimitKey = getAdminLoginRateLimitKey(request, credentials.email);
    const rateLimit = checkAdminLoginRateLimit(rateLimitKey);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many sign-in attempts. Please try again later." },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        },
      );
    }

    const session = await createAdminSession(
      credentials.email,
      credentials.password,
    );
    clearAdminLoginRateLimit(rateLimitKey);
    const cookieStore = await cookies();
    const expires = new Date(session.expire);

    cookieStore.set(ADMIN_SESSION_COOKIE, session.secret, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      expires,
    });

    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "The email or password is incorrect, or access is not allowed." },
      {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  }

  await deleteAdminSession();
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);

  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
